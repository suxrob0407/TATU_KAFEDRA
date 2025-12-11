// src/components/DeleteConfirmModal.jsx
import React from "react";

export default function DeleteConfirmModal({
  deletingRow,
  onCancel,
  onConfirm,
}) {
  if (!deletingRow) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">
            O‘chirishni tasdiqlang
          </h3>
        </div>

        <div className="px-6 py-4 text-sm space-y-2">
          <p className="text-slate-700">
            Ushbu yozuvni ro‘yxatdan o‘chirib tashlamoqchimisiz?
          </p>
          <p className="text-xs text-slate-500">
            Rahbar:{" "}
            <span className="font-medium">{deletingRow.leaderMain}</span>
            <br />
            Talaba: <span className="font-medium">{deletingRow.student}</span>
            <br />
            Guruh: <span className="font-medium">{deletingRow.group}</span>
          </p>
        </div>

        <div className="px-6 py-3 border-t border-slate-200 flex justify-end gap-3 bg-slate-50">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-1.5 text-xs border border-slate-300 rounded-md hover:bg-white"
          >
            Bekor qilish
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-1.5 text-xs rounded-md bg-rose-600 text-white hover:bg-rose-700"
          >
            Ha, o‘chir
          </button>
        </div>
      </div>
    </div>
  );
}
