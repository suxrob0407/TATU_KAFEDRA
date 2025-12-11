// src/components/TeacherModal.jsx
export default function TeacherModal({ teacher, onClose }) {
  if (!teacher) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-xs mx-4 bg-white rounded-3xl shadow-2xl border border-slate-200 relative max-h-[80vh] flex flex-col">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-1 right-3 text-slate-400 hover:text-slate-600 text-xl"
        >
          ×
        </button>

        {/* Body */}
        <div className="p-5 overflow-y-auto">
          <div className="w-full h-60 aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4 shadow">
            <img
              src={teacher.img}
              alt={teacher.name}
              className="w-full h-full object-cover"
            />
          </div>

          <h3 className="text-xl font-semibold text-slate-900 mb-1">
            {teacher.name}
          </h3>

          <span
            className={
              "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border " +
              (teacher.status === "Online"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200")
            }
          >
            {teacher.status}
          </span>

          {/* 🔽 Shu yerda telefon, email, telegram chiqaramiz */}
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <p>
              <span className="font-semibold">Telefon:</span>{" "}
              {teacher.phoneNumber}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {teacher.email}
            </p>
            <p>
              <span className="font-semibold">Telegram:</span>{" "}
              {teacher.telegramAccount}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 flex justify-end bg-slate-50 rounded-b-3xl">
          <button
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm hover:bg-slate-800"
            onClick={onClose}
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
