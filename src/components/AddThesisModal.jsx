import LeaderSelect from "./LeaderSelect";

export default function AddThesisModal({
  isOpen,
  commonForm,
  rows,
  onClose,
  onChangeCommon,
  onChangeRow,
  onAddRow,
  onRemoveRow,
  onSave,
  errorMessage,
  leaderOptions = [],
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl mt-10 max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="px-6 py-2 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Yangi yozuv(lar) qo‘shish
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg"
          >
            ×
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-4 space-y-5 text-sm">
          {errorMessage && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs text-rose-700">
              {errorMessage}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                № (rahbar/guruh tartib raqami)
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-slate-100 cursor-not-allowed"
                value={commonForm.groupNumber}
                readOnly 
              />
            </div> */}
            {/* <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Rahbar (asosiy)
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={commonForm.leaderMain}
                onChange={(e) => onChangeCommon("leaderMain", e.target.value)}
              />
            </div> */}
          </div>
          {/* Qatorlar ro‘yxati */}
          <div className="space-y-4">
            {rows.map((row, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-slate-700">
                    {index + 1}-qator
                  </p>
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveRow(index)}
                      className="text-[11px] px-2 py-1 rounded-lg border border-rose-300 text-rose-600 hover:bg-rose-50"
                    >
                      Qatorni o‘chirish
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Rahbar (ichki ustun)
                    </label>
                    <LeaderSelect
                      value={row.leaderInner ?? ""}
                      onChange={(val) => onChangeRow(index, "leaderInner", val)}
                      leaderOptions={leaderOptions}
                      placeholder={
                        commonForm.leaderMain
                          ? `Asosiy rahbar: ${commonForm.leaderMain}`
                          : "Asosiy rahbar (ustida kiritiladi)"
                      }
                    />
                    <p className="mt-1 text-[11px] text-slate-400">
                      Agar bu yerda hech narsa tanlanmasa, avtomatik tarzda
                      asosiy rahbar olinadi.
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Guruh raqami
                    </label>
                    <input
                      type="text"
                      className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                      value={row.group}
                      onChange={(e) =>
                        onChangeRow(index, "group", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Talaba F.I.O
                  </label>
                  <input
                    type="text"
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                    value={row.student}
                    onChange={(e) =>
                      onChangeRow(index, "student", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Tema (uzbek)
                  </label>
                  <textarea
                    rows={2}
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                    value={row.topicUz}
                    onChange={(e) =>
                      onChangeRow(index, "topicUz", e.target.value)
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Tema (english)
                    </label>
                    <textarea
                      rows={2}
                      className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                      value={row.topicEn}
                      onChange={(e) =>
                        onChangeRow(index, "topicEn", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Tema (rus)
                    </label>
                    <textarea
                      rows={2}
                      className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                      value={row.topicRu}
                      onChange={(e) =>
                        onChangeRow(index, "topicRu", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={onAddRow}
              className="text-[11px] px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              + Yana qator qo‘shish
            </button>
          </div>
        </div>
        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 flex justify-end gap-3 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs border border-slate-300 rounded-md hover:bg-white"
          >
            Bekor qilish
          </button>
          <button
            type="button"
            onClick={onSave}
            className="px-4 py-1.5 text-xs rounded-md bg-slate-900 text-white hover:bg-slate-800"
          >
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}
