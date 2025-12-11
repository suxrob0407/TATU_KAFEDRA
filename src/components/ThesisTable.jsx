// src/components/ThesisTable.jsx
import { TbFilterSearch } from "react-icons/tb";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

// Umumiy filter komponenti (Rahbar / Guruh / Talaba uchun)
function ColumnFilter({
  label,
  filterOpen,
  setFilterOpen,
  search,
  setSearch,
  allChecked,
  onToggleAll,
  visibleOptions,
  selectedMap,
  setSelectedMap,
  setTeacherPage,
}) {
  return (
    <div className="relative inline-flex  items-center gap-1">
      <span>{label}</span>
      <button
        type="button"
        className="border border-slate-300 rounded px-1 py-0.5 text-[10px] leading-none hover:bg-slate-100"
        onClick={() => setFilterOpen((prev) => !prev)}
      >
        <TbFilterSearch className="h-4 w-4" />
      </button>
      {filterOpen && (
        <div className="absolute left-0 top-full mt-1 z-50 w-64 rounded-md border border-slate-200 bg-white shadow-lg p-2 text-[11px]">
          {/* Qidirish */}
          <div className="mb-2">
            <input
              type="text"
              placeholder="Qidirish..."
              className="w-full border border-slate-300 rounded px-2 py-1 text-[11px] focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {/* Barchasini tanlash */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-1">
            <input
              id={`${label}-select-all`}
              type="checkbox"
              className="h-3 w-3"
              checked={allChecked}
              onChange={(e) => {
                onToggleAll(e.target.checked);
                setTeacherPage(1);
              }}
            />
            <label htmlFor={`${label}-select-all`} className="cursor-pointer">
              Barchasini tanlash
            </label>
          </div>
          {/* Variantlar */}
          <div className="max-h-40 overflow-auto space-y-1">
            {visibleOptions.map((name) => (
              <label
                key={name}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="h-3 w-3"
                  checked={!!selectedMap[name]}
                  onChange={() => {
                    setSelectedMap((prev) => {
                      const next = { ...prev, [name]: !prev[name] };
                      return next;
                    });
                    setTeacherPage(1);
                  }}
                />
                <span>{name}</span>
              </label>
            ))}

            {visibleOptions.length === 0 && (
              <p className="text-slate-400">Hech narsa topilmadi.</p>
            )}
          </div>
          {/* OK tugmasi */}
          <div className="flex justify-end mt-2 gap-2">
            <button
              type="button"
              className="px-3 py-1 text-[11px] border border-slate-300 rounded hover:bg-slate-100"
              onClick={() => setFilterOpen(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ThesisTable({
  rows,
  groupMeta,

  // Rahbar filter props
  leaderFilterOpen,
  setLeaderFilterOpen,
  leaderSearch,
  setLeaderSearch,
  leaderAllChecked,
  onLeaderToggleAll,
  visibleLeaderOptions,
  selectedLeaders,
  setSelectedLeaders,

  // Guruh filter props
  groupFilterOpen,
  setGroupFilterOpen,
  groupSearch,
  setGroupSearch,
  groupAllChecked,
  onGroupToggleAll,
  visibleGroupOptions,
  selectedGroups,
  setSelectedGroups,

  // Talaba filter props
  studentFilterOpen,
  setStudentFilterOpen,
  studentSearch,
  setStudentSearch,
  studentAllChecked,
  onStudentToggleAll,
  visibleStudentOptions,
  selectedStudents,
  setSelectedStudents,
  setTeacherPage,
  onEdit,
  onDelete,
}) {
  return (
    <table className="w-full min-w-full text-xs">
      <thead className="bg-slate-50">
        <tr>
          {/* Rahbar (ichki ustun) + filter */}
          <th className="px-2 py-3 text-center font-medium text-slate-600 border-r border-b border-slate-200 w-40">
            <ColumnFilter
              label="Rahbar (F.I.O)"
              filterOpen={leaderFilterOpen}
              setFilterOpen={setLeaderFilterOpen}
              search={leaderSearch}
              setSearch={setLeaderSearch}
              allChecked={leaderAllChecked}
              onToggleAll={onLeaderToggleAll}
              visibleOptions={visibleLeaderOptions}
              selectedMap={selectedLeaders}
              setSelectedMap={setSelectedLeaders}
              setTeacherPage={setTeacherPage}
            />
          </th>
          <th className="px-2 py-3 text-left font-medium text-slate-600 border-r border-b border-slate-200 w-[260px]">
            Tema (uzbek)
          </th>
          <th className="px-2 py-3 text-left font-medium text-slate-600 border-r border-b border-slate-200 w-[260px]">
            Tema (english)
          </th>
          <th className="px-2 py-3 text-left font-medium text-slate-600 border-r border-b border-slate-200 w-[260px]">
            Tema (rus)
          </th>
          {/* Guruh raqami + filter */}
          <th className="px-2 py-3 text-center font-medium text-slate-600 border-r border-b border-slate-200 w-36">
            <ColumnFilter
              label="Guruh raqami"
              filterOpen={groupFilterOpen}
              setFilterOpen={setGroupFilterOpen}
              search={groupSearch}
              setSearch={setGroupSearch}
              allChecked={groupAllChecked}
              onToggleAll={onGroupToggleAll}
              visibleOptions={visibleGroupOptions}
              selectedMap={selectedGroups}
              setSelectedMap={setSelectedGroups}
              setTeacherPage={setTeacherPage}
            />
          </th>
          {/* Talaba F.I.O + filter */}
          <th className="px-2 py-3 text-left font-medium text-slate-600 border-r border-b border-slate-200 w-[220px]">
            <ColumnFilter
              label="Talaba F.I.O"
              filterOpen={studentFilterOpen}
              setFilterOpen={setStudentFilterOpen}
              search={studentSearch}
              setSearch={setStudentSearch}
              allChecked={studentAllChecked}
              onToggleAll={onStudentToggleAll}
              visibleOptions={visibleStudentOptions}
              selectedMap={selectedStudents}
              setSelectedMap={setSelectedStudents}
              setTeacherPage={setTeacherPage}
            />
          </th>
          <th className="px-2 py-3 text-center font-medium text-slate-600 border-b border-slate-200 w-28">
            Amal
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const meta = groupMeta[row.groupNumber];
          const colorClass =
            row.status === "green"
              ? "bg-green-200"
              : row.status === "yellow"
              ? "bg-yellow-200"
              : "";
          return (
            <tr key={row.uid} className="align-middle">
              {/* Rahbar (ichki ustun) */}
              <td className="px-2 border-r py-3 border-b border-slate-200 text-center text-slate-800">
                {row.leaderInner}
              </td>
              {/* Temalar */}
              <td
                className={
                  "px-2 py-3 border-r border-b border-slate-200 text-justify text-slate-800 " +
                  colorClass
                }
              >
                {row.topicUz}
              </td>
              <td
                className={
                  "px-2 py-3 border-r border-b border-slate-200 text-justify text-slate-800 " +
                  colorClass
                }
              >
                {row.topicEn}
              </td>
              <td
                className={
                  "px-2 py-3 border-r border-b border-slate-200 text-justify text-slate-800 " +
                  colorClass
                }
              >
                {row.topicRu}
              </td>
              {/* Guruh / Talaba */}
              <td className="px-2 border-r py-3 border-b border-slate-200 text-center text-slate-700">
                {row.group}
              </td>
              <td className="px-2 border-r py-3 border-b border-slate-200 text-slate-800">
                {row.student}
              </td>
              {/* Amal */}
              <td className="px-2 py-3 border-b border-slate-200">
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(row)}
                    className="inline-flex items-center rounded-md border border-slate-300 px-2 py-1 text-[11px] hover:bg-slate-100"
                  >
                    <FaRegEdit className="w-5 h-5 text-blue-600" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(row)}
                    className="inline-flex items-center rounded-md border border-rose-300 px-2 py-1 text-[11px] text-rose-700 hover:bg-rose-50"
                  >
                    <RiDeleteBin6Line className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
        {rows.length === 0 && (
          <tr>
            <td
              colSpan={7}
              className="px-4 py-6 text-center text-slate-400 text-sm"
            >
              Bu yo‘nalish bo‘yicha ma’lumotlar mavjud emas.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
