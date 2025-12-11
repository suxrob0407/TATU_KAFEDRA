// src/components/TeacherDetailTable.jsx
export default function TeacherDetailTable({
  selectedTeacher,
  rows,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
  PaginationComponent,
}) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const visible = rows.slice(startIndex, startIndex + pageSize);

  const handlePageSizeSelect = (e) => {
    onPageSizeChange(Number(e.target.value));
  };

  const goPage = (p) => {
    if (p < 1 || p > totalPages) return;
    onPageChange(p);
  };

  return (
    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white flex flex-col">
      <div className="px-4 py-3 border-b border-slate-200">
        {selectedTeacher ? (
          <>
            <h3 className="text-sm font-semibold text-slate-900">
              {selectedTeacher.fio}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Biriktirilgan talabalar ro‘yxati.
            </p>
          </>
        ) : (
          <h3 className="text-sm font-semibold text-slate-900">
            O‘qituvchini tanlang
          </h3>
        )}
      </div>

      <div className="flex-1 overflow-auto">
        {selectedTeacher ? (
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                  #
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                  Talaba F.I.O
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                  Guruh
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600 border-b">
                  Holat
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-slate-400"
                  >
                    Bu o‘qituvchiga hozircha ma’lumot biriktirilmagan.
                  </td>
                </tr>
              ) : (
                visible.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 border-b text-slate-700">
                      {row.id}
                    </td>
                    <td className="px-4 py-3 border-b text-slate-700">
                      {row.fio}
                    </td>
                    <td className="px-4 py-3 border-b text-slate-700">
                      {row.guruh}
                    </td>
                    <td className="px-4 py-3 border-b">
                      <span
                        className={
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium " +
                          (row.status === "Faol"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700")
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        ) : (
          <div className="px-4 py-10 text-center text-slate-400 text-sm">
            Chap tomondagi jadvaldan o‘qituvchini tanlang.
          </div>
        )}
      </div>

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
          {!selectedTeacher
            ? "O‘qituvchi tanlanmagan"
            : rows.length === 0
            ? "0 ta yozuv"
            : `${startIndex + 1}–${Math.min(
                startIndex + visible.length,
                rows.length
              )} / ${rows.length} ta yozuv`}
        </p>

        <PaginationComponent
          current={currentPage}
          total={totalPages}
          onChange={goPage}
        />
      </div>
    </div>
  );
}
