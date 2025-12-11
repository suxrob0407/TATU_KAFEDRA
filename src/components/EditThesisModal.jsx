// src/components/EditThesisModal.jsx
import React from "react";

export default function EditThesisModal({
  editingRow,
  editForm,
  onClose,
  onChange,
  onSave,
}) {
  if (!editingRow) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl mt-10 max-h-[90vh] overflow-auto">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Qatorni tahrirlash (№ {editingRow.groupNumber})
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-4 space-y-4 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Rahbar (asosiy)
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.leaderMain}
                onChange={(e) => onChange("leaderMain", e.target.value)}
              />
            </div> */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Rahbar 
                {/* Rahbar (ichki ustun) */}
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.leaderInner}
                onChange={(e) => onChange("leaderInner", e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Tema (uzbek)
            </label>
            <textarea
              rows={3}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={editForm.topicUz}
              onChange={(e) => onChange("topicUz", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Tema (english)
              </label>
              <textarea
                rows={3}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.topicEn}
                onChange={(e) => onChange("topicEn", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Tema (rus)
              </label>
              <textarea
                rows={3}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.topicRu}
                onChange={(e) => onChange("topicRu", e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Guruh raqami
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.group}
                onChange={(e) => onChange("group", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Talaba F.I.O
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={editForm.student}
                onChange={(e) => onChange("student", e.target.value)}
              />
            </div>
          </div>
        </div>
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
