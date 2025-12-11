// src/pages/InfoPage.jsx
import React, { useState, useEffect, useMemo } from "react";
import Pagination from "../components/Pagination";
import { TYPES } from "../data/thesisData";
import TypeTabs from "../components/TypeTabs";
import ThesisTable from "../components/ThesisTable";
import EditThesisModal from "../components/EditThesisModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import AddThesisModal from "../components/AddThesisModal";
import { IoPersonAdd } from "react-icons/io5";
import { useThesis } from "../context/ThesisContext";

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

export default function InfoPage() {
  const { rowsByType, addRows, updateRow, deleteRow } = useThesis();

  const [activeType, setActiveType] = useState("kunduzgi");

  // Pagination
  const [teacherPage, setTeacherPage] = useState(1);
  const [teacherPageSize, setTeacherPageSize] = useState(5);
  // Rahbar filtri
  const [leaderFilterOpen, setLeaderFilterOpen] = useState(false);
  const [leaderSearch, setLeaderSearch] = useState("");
  const [selectedLeaders, setSelectedLeaders] = useState({});
  // Guruh filtri
  const [groupFilterOpen, setGroupFilterOpen] = useState(false);
  const [groupSearch, setGroupSearch] = useState("");
  const [selectedGroups, setSelectedGroups] = useState({});
  // Talaba filtri
  const [studentFilterOpen, setStudentFilterOpen] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudents, setSelectedStudents] = useState({});
  // Edit/Delete
  const [deletingRow, setDeletingRow] = useState(null);
  const [editingRow, setEditingRow] = useState(null);
  const [editForm, setEditForm] = useState({
    leaderMain: "",
    leaderInner: "",
    topicUz: "",
    topicEn: "",
    topicRu: "",
    group: "",
    student: "",
  });
  // Add (multi-row)
  const [addingOpen, setAddingOpen] = useState(false);
  const [addError, setAddError] = useState("");
  const [addCommon, setAddCommon] = useState({
    groupNumber: "",
    leaderMain: "",
  });
  const [addRowsForm, setAddRowsForm] = useState([
    {
      leaderInner: "",
      topicUz: "",
      topicEn: "",
      topicRu: "",
      group: "",
      student: "",
    },
  ]);
  // Aktiv yo'nalishdagi barcha qatorlar
  const rowsForType = rowsByType[activeType] || [];
  // Unikal rahbarlar (ichki ustun bo'yicha, yo bo'lmasa asosiy rahbar)
  const leadersForType = useMemo(() => {
    const set = new Set();
    rowsForType.forEach((r) => {
      const name = r.leaderInner || r.leaderMain;
      if (name) set.add(name);
    });
    return Array.from(set);
  }, [rowsForType]);
  // Unikal guruhlar
  const groupsForType = useMemo(() => {
    const set = new Set();
    rowsForType.forEach((r) => {
      if (r.group) set.add(r.group);
    });
    return Array.from(set);
  }, [rowsForType]);
  // Unikal talabalar
  const studentsForType = useMemo(() => {
    const set = new Set();
    rowsForType.forEach((r) => {
      if (r.student) set.add(r.student);
    });
    return Array.from(set);
  }, [rowsForType]);
  // Yo'nalish o'zgarganda filter va paginationni reset qilish
  useEffect(() => {
    setLeaderSearch("");
    setGroupSearch("");
    setStudentSearch("");
    setSelectedLeaders({});
    setSelectedGroups({});
    setSelectedStudents({});
    setTeacherPage(1);
  }, [activeType]);

  // --- Kombinatsiyalangan filter ---
  const hasLeaderFilter = Object.values(selectedLeaders).some(Boolean);
  const hasGroupFilter = Object.values(selectedGroups).some(Boolean);
  const hasStudentFilter = Object.values(selectedStudents).some(Boolean);

  const filteredRowsForType = rowsForType.filter((r) => {
    const leaderKey = r.leaderInner || r.leaderMain;
    if (hasLeaderFilter && !selectedLeaders[leaderKey]) return false;
    if (hasGroupFilter && !selectedGroups[r.group]) return false;
    if (hasStudentFilter && !selectedStudents[r.student]) return false;
    return true;
  });

  // --- Pagination ---
  const teacherTotalPages = Math.max(
    1,
    Math.ceil(filteredRowsForType.length / teacherPageSize)
  );
  const teacherCurrentPage = Math.min(teacherPage, teacherTotalPages);
  const teacherStartIndex = (teacherCurrentPage - 1) * teacherPageSize;
  const teacherVisible = filteredRowsForType.slice(
    teacherStartIndex,
    teacherStartIndex + teacherPageSize
  );
  // Page soni kamayib ketganda avtomatik tuzatish
  useEffect(() => {
    const total = Math.max(
      1,
      Math.ceil(filteredRowsForType.length / teacherPageSize)
    );
    if (teacherPage > total) {
      setTeacherPage(total);
    }
  }, [filteredRowsForType.length, teacherPageSize, teacherPage]);
  // RowSpan uchun meta (hozircha jadvalda ishlatilmayapti, lekin strukturani saqlab qo'yamiz)
  const groupMeta = {};
  teacherVisible.forEach((row) => {
    if (!groupMeta[row.groupNumber]) {
      groupMeta[row.groupNumber] = { firstUid: row.uid, count: 0 };
    }
    groupMeta[row.groupNumber].count += 1;
  });
  // --- Yo'nalish / Page size / page ---
  const handleTypeChange = (typeId) => {
    setActiveType(typeId);
    setTeacherPage(1);
  };

  const handleTeacherPageSizeChange = (e) => {
    const newSize = Number(e.target.value);
    setTeacherPageSize(newSize);
    setTeacherPage(1);
  };

  const goTeacherPage = (p) => {
    if (p < 1 || p > teacherTotalPages) return;
    setTeacherPage(p);
  };

  // --- Filterlarning “Barchasi” holati va handlerlari ---
  const leaderAllChecked =
    leadersForType.length > 0 &&
    leadersForType.every((l) => selectedLeaders[l]);

  const handleLeaderToggleAll = (checked) => {
    if (!checked) {
      setSelectedLeaders({});
    } else {
      const map = {};
      leadersForType.forEach((l) => (map[l] = true));
      setSelectedLeaders(map);
    }
    setTeacherPage(1);
  };

  const visibleLeaderOptions = leadersForType.filter((l) =>
    l.toLowerCase().includes(leaderSearch.toLowerCase())
  );

  const groupAllChecked =
    groupsForType.length > 0 && groupsForType.every((g) => selectedGroups[g]);

  const handleGroupToggleAll = (checked) => {
    if (!checked) {
      setSelectedGroups({});
    } else {
      const map = {};
      groupsForType.forEach((g) => (map[g] = true));
      setSelectedGroups(map);
    }
    setTeacherPage(1);
  };

  const visibleGroupOptions = groupsForType.filter((g) =>
    g.toLowerCase().includes(groupSearch.toLowerCase())
  );

  const studentAllChecked =
    studentsForType.length > 0 &&
    studentsForType.every((s) => selectedStudents[s]);

  const handleStudentToggleAll = (checked) => {
    if (!checked) {
      setSelectedStudents({});
    } else {
      const map = {};
      studentsForType.forEach((s) => (map[s] = true));
      setSelectedStudents(map);
    }
    setTeacherPage(1);
  };

  const visibleStudentOptions = studentsForType.filter((s) =>
    s.toLowerCase().includes(studentSearch.toLowerCase())
  );
  // --- EDIT ---
  const openEditModal = (row) => {
    setEditingRow(row);
    setEditForm({
      leaderMain: row.leaderMain,
      leaderInner: row.leaderInner,
      topicUz: row.topicUz,
      topicEn: row.topicEn,
      topicRu: row.topicRu,
      group: row.group,
      student: row.student,
    });
  };

  const closeEditModal = () => {
    setEditingRow(null);
  };

  const handleEditChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEditSave = () => {
    if (!editingRow) return;
    updateRow(activeType, editingRow.uid, {
      leaderMain: editForm.leaderMain,
      leaderInner: editForm.leaderInner,
      topicUz: editForm.topicUz,
      topicEn: editForm.topicEn,
      topicRu: editForm.topicRu,
      group: editForm.group,
      student: editForm.student,
    });
    setEditingRow(null);
  };
  // --- DELETE ---
  const handleDeleteClick = (row) => {
    setDeletingRow(row);
  };

  const confirmDelete = () => {
    if (!deletingRow) return;
    if (editingRow && editingRow.uid === deletingRow.uid) {
      setEditingRow(null);
    }
    deleteRow(activeType, deletingRow.uid);
    setDeletingRow(null);
  };

  const cancelDelete = () => {
    setDeletingRow(null);
  };
  // --- ADD (multi-row) ---
  const getNextGroupNumber = () => {
    const list = rowsByType[activeType] || [];
    if (!list.length) return 1;
    const max = Math.max(
      ...list.map((r) => {
        const n = Number(r.groupNumber);
        return Number.isNaN(n) ? 0 : n;
      })
    );
    return max + 1;
  };

  const handleAddCommonChange = (field, value) => {
    setAddCommon((prev) => ({ ...prev, [field]: value }));
    setAddError("");
  };

  const handleAddRowChange = (index, field, value) => {
    setAddRowsForm((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
    setAddError("");
  };

  const handleAddRowAppend = () => {
    setAddRowsForm((prev) => [
      ...prev,
      {
        leaderInner: "",
        topicUz: "",
        topicEn: "",
        topicRu: "",
        group: "",
        student: "",
      },
    ]);
  };

  const handleAddRowRemove = (index) => {
    setAddRowsForm((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddSave = () => {
    const validRows = addRowsForm.filter(
      (r) => r.student && r.student.trim().length > 0
    );
    console.log("vaslidRows", validRows);

    if (validRows.length === 0) {
      setAddError("Kamida bitta talaba F.I.O kiritilishi kerak.");
      return;
    }

    const newRows = validRows.map((row) => ({
      uid:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString() + Math.random(),
      groupNumber: Number(addCommon.groupNumber || 0),
      leaderMain: addCommon.leaderMain,
      leaderInner: row.leaderInner || addCommon.leaderMain,
      topicUz: row.topicUz,
      topicEn: row.topicEn,
      topicRu: row.topicRu,
      group: row.group,
      student: row.student,
      status: "default",
    }));

    addRows(activeType, newRows);

    setAddError("");
    setAddCommon({
      groupNumber: "",
      leaderMain: "",
    });
    setAddRowsForm([
      {
        leaderInner: "",
        topicUz: "",
        topicEn: "",
        topicRu: "",
        group: "",
        student: "",
      },
    ]);
    setAddingOpen(false);
  };

  const openAddModal = () => {
    const next = getNextGroupNumber();
    setAddCommon((prev) => ({
      ...prev,
      groupNumber: String(next),
    }));
    setAddRowsForm([
      {
        leaderInner: "",
        topicUz: "",
        topicEn: "",
        topicRu: "",
        group: "",
        student: "",
      },
    ]);
    setAddError("");
    setAddingOpen(true);
  };

  return (
    <div className="mx-auto flex flex-col w-full">
      {/* Sarlavha */}
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Yo‘nalish tanlang
        </h2>
        <p className="text-slate-500 text-sm">
          Qaysi yo‘nalish bo‘yicha ma’lumot ko‘rmoqchi bo‘lsangiz, tugmani
          bosing.
        </p>
      </div>
      {/* Yo'nalish tugmalari */}
      <TypeTabs
        types={TYPES}
        activeType={activeType}
        onChange={handleTypeChange}
      />
      {/* Jadval kartasi */}
      <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white flex flex-col mb-10">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Bitiruv ishlari ro‘yxati
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Strukturasi Word / Excel faylingizdagi jadvalga mos.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="px-3 py-1.5 text-xs rounded-xl bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center"
          >
            <IoPersonAdd className="h-5 w-5 text-white" />
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          <ThesisTable
            rows={teacherVisible}
            groupMeta={groupMeta}
            // Rahbar filter props
            leaderFilterOpen={leaderFilterOpen}
            setLeaderFilterOpen={setLeaderFilterOpen}
            leaderSearch={leaderSearch}
            setLeaderSearch={setLeaderSearch}
            leaderAllChecked={leaderAllChecked}
            onLeaderToggleAll={handleLeaderToggleAll}
            visibleLeaderOptions={visibleLeaderOptions}
            selectedLeaders={selectedLeaders}
            setSelectedLeaders={setSelectedLeaders}
            // Guruh filter props
            groupFilterOpen={groupFilterOpen}
            setGroupFilterOpen={setGroupFilterOpen}
            groupSearch={groupSearch}
            setGroupSearch={setGroupSearch}
            groupAllChecked={groupAllChecked}
            onGroupToggleAll={handleGroupToggleAll}
            visibleGroupOptions={visibleGroupOptions}
            selectedGroups={selectedGroups}
            setSelectedGroups={setSelectedGroups}
            // Talaba filter props
            studentFilterOpen={studentFilterOpen}
            setStudentFilterOpen={setStudentFilterOpen}
            studentSearch={studentSearch}
            setStudentSearch={setStudentSearch}
            studentAllChecked={studentAllChecked}
            onStudentToggleAll={handleStudentToggleAll}
            visibleStudentOptions={visibleStudentOptions}
            selectedStudents={selectedStudents}
            setSelectedStudents={setSelectedStudents}
            // umumiy
            setTeacherPage={setTeacherPage}
            onEdit={openEditModal}
            onDelete={handleDeleteClick}
          />
        </div>
        {/* Pagination */}
        <div className="px-4 py-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span>Ko‘rsatish:</span>
            <select
              className="border border-slate-300 rounded-md px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={teacherPageSize}
              onChange={handleTeacherPageSizeChange}
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1" />
          <p className="text-[11px] text-slate-500">
            {filteredRowsForType.length === 0
              ? "0 ta yozuv"
              : `${teacherStartIndex + 1}–${Math.min(
                  teacherStartIndex + teacherVisible.length,
                  filteredRowsForType.length
                )} / ${filteredRowsForType.length} ta yozuv`}
          </p>
          <Pagination
            current={teacherCurrentPage}
            total={teacherTotalPages}
            onChange={goTeacherPage}
          />
        </div>
      </div>
      {/* EDIT MODAL */}
      <EditThesisModal
        editingRow={editingRow}
        editForm={editForm}
        onClose={closeEditModal}
        onChange={handleEditChange}
        onSave={handleEditSave}
      />
      {/* DELETE MODAL */}
      <DeleteConfirmModal
        deletingRow={deletingRow}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
      {/* ADD MODAL */}
      <AddThesisModal
        errorMessage={addError}
        isOpen={addingOpen}
        commonForm={addCommon}
        rows={addRowsForm}
        onClose={() => setAddingOpen(false)}
        onChangeCommon={handleAddCommonChange}
        onChangeRow={handleAddRowChange}
        onAddRow={handleAddRowAppend}
        onRemoveRow={handleAddRowRemove}
        onSave={handleAddSave}
        leaderOptions={leadersForType}
      />
    </div>
  );
}
