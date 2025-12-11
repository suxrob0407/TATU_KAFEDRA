// src/components/TeacherTable.jsx
import { useRef, useState } from "react";

export default function TeacherTable({
  teachers,
  selectedTeacherId,
  page,
  pageSize,
  onRowClick,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
  PaginationComponent,

  // Excel
  onExcelUpload, // (teacherId, file) => void
  uploadMetaByTeacher = {}, // { [teacherId]: { fileName, rowCount, uploadedAt } }
}) {
  const fileInputRef = useRef(null);
  const [currentTeacherForUpload, setCurrentTeacherForUpload] = useState(null);

  const teacherTotalPages = Math.max(1, Math.ceil(teachers.length / pageSize));
  const currentPage = Math.min(page, teacherTotalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const visible = teachers.slice(startIndex, startIndex + pageSize);

  const handlePageSizeSelect = (e) => {
    onPageSizeChange(Number(e.target.value));
  };

  const goPage = (p) => {
    if (p < 1 || p > teacherTotalPages) return;
    onPageChange(p);
  };

  const handleExcelButtonClick = (teacherId) => {
    if (!onExcelUpload) return;
    setCurrentTeacherForUpload(teacherId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !currentTeacherForUpload) {
      e.target.value = "";
      return;
    }

    onExcelUpload?.(currentTeacherForUpload, file);

    setCurrentTeacherForUpload(null);
    e.target.value = "";
  };

  return (
    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white flex flex-col">
      <div className="px-4 py-3 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900">
          O‘qituvchilar ro‘yxati
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Satrdan birini bosing – o‘ng tomonda shu o‘qituvchi bo‘yicha
          ma’lumotlar ochiladi.
        </p>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                #
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                F.I.O
              </th>
              <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                Kafedra
              </th>
              <th className="px-4 py-3 text-right font-medium text-slate-600 border-b">
                Talabalar fayli
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t) => {
              const isSelected = t.id === selectedTeacherId;
              const meta = uploadMetaByTeacher[t.id]; // {fileName,rowCount,...}

              return (
                <tr
                  key={t.id}
                  className={
                    "hover:bg-slate-50 " + (isSelected ? "bg-slate-100" : "")
                  }
                >
                  {/* Qatorni tanlash */}
                  <td
                    className="px-4 py-3 border-b text-slate-700 cursor-pointer"
                    onClick={() => onRowClick(t.id)}
                  >
                    {t.id}
                  </td>
                  <td
                    className="px-4 py-3 border-b text-slate-800 cursor-pointer"
                    onClick={() => onRowClick(t.id)}
                  >
                    {t.fio}
                  </td>
                  <td
                    className="px-4 py-3 border-b text-slate-700 cursor-pointer"
                    onClick={() => onRowClick(t.id)}
                  >
                    {t.kafedra}
                  </td>

                  {/* Excel yuklash + yuklangan info */}
                  <td className="px-4 py-3 border-b text-right align-middle">
                    <div className="flex flex-col items-end gap-1">
                      <button
                        type="button"
                        onClick={() => handleExcelButtonClick(t.id)}
                        className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-slate-400"
                      >
                        {meta ? "Qayta yuklash" : "Excel yuklash"}
                      </button>

                      {meta ? (
                        <div className="text-[10px] text-slate-400 text-right max-w-[180px] truncate">
                          <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 mr-1">
                            Yuklangan
                          </span>
                          {meta.fileName} · {meta.rowCount} ta
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400">
                          Fayl yuklanmagan
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {visible.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-slate-400 text-sm"
                >
                  Bu yo‘nalish bo‘yicha o‘qituvchilar mavjud emas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Yashirin input – barcha o‘qituvchilar uchun umumiy */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Footer */}
      <div className="px-4 py-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <span>Ko‘rsatish:</span>
          <select
            className="border border-slate-300 rounded-md px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-slate-400"
            value={pageSize}
            onChange={handlePageSizeSelect}
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1" />

        <p className="text-[11px] text-slate-500">
          {teachers.length === 0
            ? "0 ta o‘qituvchi"
            : `${startIndex + 1}–${Math.min(
                startIndex + visible.length,
                teachers.length
              )} / ${teachers.length} ta o‘qituvchi`}
        </p>

        <PaginationComponent
          current={currentPage}
          total={teacherTotalPages}
          onChange={goPage}
        />
      </div>
    </div>
  );
}
