import { useState } from "react";
import TeacherModal from "../components/TeacherModal";
import { TEACHERS } from "../data/teachers";

export default function HomePage() {
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  return (
    <div className="mt-2 px-10">
      <h1 className="text-3xl font-semibold text-slate-900 mb-4 text-center">
        Fakultet O‘qituvchilar ro‘yxati
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {TEACHERS.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-3xl shadow-md border border-slate-200 p-4 flex flex-col"
          >
            {/* Rasm */}
            <div className="w-full aspect-square rounded-2xl overflow-hidden mb-3 bg-slate-100">
              <img
                src={t.img}
                alt={t.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Ma'lumotlar */}
            <div className="flex-1 space-y-1">
              <p className="text-sm font-semibold text-slate-900">{t.name}</p>
              <p className="text-sm text-slate-600">
                Status:{" "}
                <span
                  className={
                    t.status === "Online"
                      ? "text-emerald-600 font-medium"
                      : "text-red-500 font-medium"
                  }
                >
                  {t.status}
                </span>
              </p>
              <p className="text-xs text-slate-600">
                Tel: <span className="font-medium">{t.phoneNumber}</span>
              </p>
              <p className="text-xs text-slate-600 truncate">
                Email: <span className="font-medium">{t.email}</span>
              </p>
              <p className="text-xs text-slate-600">
                Telegram:{" "}
                <span className="font-medium">{t.telegramAccount}</span>
              </p>
            </div>
            {/* Batafsil tugmasi */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedTeacher(t)}
                className="px-4 py-2 text-sm rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition"
              >
                Batafsil
              </button>
            </div>
          </div>
        ))}
      </div>
      <TeacherModal
        teacher={selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
      />
    </div>
  );
}
