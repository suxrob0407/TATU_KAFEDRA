// src/pages/AdminPage.jsx
import React, { useMemo, useState, useEffect } from "react";
import { useThesis } from "../context/ThesisContext";
import { TYPES } from "../data/thesisData";
import { ImExit } from "react-icons/im";

const ADMIN_CODE = "2025"; // o'zing xohlagan kod

export default function AdminPage() {
  const { rowsByType, addRows, deleteRow } = useThesis();
  const [activeType, setActiveType] = useState("kunduzgi");       
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const flag = sessionStorage.getItem("adminAuthorized_v1");
    if (flag === "1") {
      setIsAuthorized(true);
    }
  }, []);

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    if (codeInput === ADMIN_CODE) {
      setIsAuthorized(true);
      setCodeError("");
      if (typeof window !== "undefined") {
        sessionStorage.setItem("adminAuthorized_v1", "1");
      }
    } else {
      setCodeError("Kod noto‘g‘ri. Qayta urinib ko‘ring.");
    }
  };
  const rows = rowsByType[activeType] || [];
  const [form, setForm] = useState({
    leaderMain: "",
    leaderInner: "",
    topicUz: "",
    topicEn: "",
    topicRu: "",
    group: "",
    student: "",
  });
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };
 const handleAdd = () => {
   if (!form.student || form.student.trim() === "") {
     alert("Talaba F.I.O majburiy.");
     return;
   }
   const resolvedLeaderMain =
     form.leaderMain && form.leaderMain.trim() !== ""
       ? form.leaderMain
       : form.leaderInner || "";
   const list = rowsByType[activeType] || [];
   const maxGroup = list.length
     ? Math.max(...list.map((r) => Number(r.groupNumber) || 0))
     : 0;
   const groupNumber = maxGroup + 1;

   const newRow = {
     uid:
       typeof crypto !== "undefined" && crypto.randomUUID
         ? crypto.randomUUID()
         : Date.now().toString() + Math.random(),
     groupNumber,
     leaderMain: resolvedLeaderMain,
     leaderInner: form.leaderInner || resolvedLeaderMain,
     topicUz: form.topicUz,
     topicEn: form.topicEn,
     topicRu: form.topicRu,
     group: form.group,
     student: form.student,
     status: "default",
   };

   addRows(activeType, [newRow]);

   setForm({
     leaderMain: "",
     leaderInner: "",
     topicUz: "",
     topicEn: "",
     topicRu: "",
     group: "",
     student: "",
   });
 };

  const handleDelete = (uid) => {
    if (!window.confirm("Rostdan o‘chirmoqchimisiz?")) return;
    deleteRow(activeType, uid);
  };

  const typeLabel = useMemo(
    () => TYPES.find((t) => t.id === activeType)?.label || "",
    [activeType]
  );
  const handleLogout = () => {
    setIsAuthorized(false);
    setCodeInput("");
    setCodeError("");
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("adminAuthorized_v1");
    }
  };
  if (!isAuthorized) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-md p-6">
          <h1 className="text-lg font-semibold text-slate-900 mb-1 text-center">
            Admin panelga kirish
          </h1>
          <p className="text-xs text-slate-500 mb-4 text-center">
            Iltimos, admin kirish kodi bilan tasdiqlang.
          </p>
          <form onSubmit={handleCodeSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setCodeError("");
                }}
                // placeholder="Masalan: 2025ADMIN"
              />
            </div>
            {codeError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-700">
                {codeError}
              </div>
            )}
            <button
              type="submit"
              className="w-full mt-1 py-2 text-sm rounded-lg bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.99] transition"
            >
              Kirish
            </button>
          </form>
        </div>
      </div>
    );
  }
  // Authorized holat
  return (
    <div className="space-y-6 ">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 mb-1">
            Admin panel – Bitiruv ishlari
          </h1>
          <p className="text-sm text-slate-500 max-w-xl">
            Shu bo‘lim orqali jadvalga yozuv qo‘shasiz yoki o‘chirasiz.
            O‘zgarishlar avtomatik ravishda “Ma’lumotlar” bo‘limida ham
            ko‘rinadi.
          </p>
        </div>
        <div className="flex items-center gap-3 mb-5">
          <span className="text-sm text-slate-600">Yo‘nalish:</span>
          <select
            className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-slate-400"
            value={activeType}
            onChange={(e) => setActiveType(e.target.value)}
          >
            {TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
          <span className="text-xs text-slate-400">
            (Hozir: {typeLabel} yo‘nalishi)
          </span>
        </div>
        <button
          type="button"
          className="text-[11px] px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100"
          onClick={handleLogout}
        >
          {/* Chiqish */}
          <ImExit className="w-6 h-6" />
        </button>
      </div>
      {/* Jadval */}
      <div className="flex gap-10 justify-between items-center mb-5">
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden w-1/2 p-1 h-[420px]">
          <div className="px-4 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">
              Yozuvlar ({rows.length} ta)
            </span>
          </div>
          <div className="max-h-[380px] overflow-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-2 py-2 border-b border-slate-200 text-left w-40">
                    Rahbar
                  </th>
                  <th className="px-2 py-2 border-b border-slate-200 text-left">
                    Tema (uzbek)
                  </th>
                  <th className="px-2 py-2 border-b border-slate-200 text-left w-32">
                    Guruh
                  </th>
                  <th className="px-2 py-2 border-b border-slate-200 text-left w-48">
                    Talaba
                  </th>
                  <th className="px-2 py-2 border-b border-slate-200 text-center w-20">
                    Amal
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.uid} className="align-top">
                    <td className="px-2 py-2 border-b border-slate-100">
                      {r.leaderInner}
                    </td>
                    <td className="px-2 py-2 border-b border-slate-100 text-justify">
                      {r.topicUz}
                    </td>
                    <td className="px-2 py-2 border-b border-slate-100">
                      {r.group}
                    </td>
                    <td className="px-2 py-2 border-b border-slate-100">
                      {r.student}
                    </td>
                    <td className="px-2 py-2 border-b border-slate-100 text-center">
                      <button
                        onClick={() => handleDelete(r.uid)}
                        className="px-2 py-1 text-[11px] rounded-md border border-rose-300 text-rose-600 hover:bg-rose-50"
                      >
                        O‘chirish
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-6 text-center text-slate-400 text-sm"
                    >
                      Hozircha yozuv yo‘q.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tez qo'shish formasi */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-3 w-1/2">
          <h2 className="text-sm font-semibold text-slate-900">
            Yangi yozuv qo‘shish
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Rahbar (asosiy) *
            </label>
            <input
              type="text"
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={form.leaderMain}
              onChange={(e) => handleChange("leaderMain", e.target.value)}
            />
          </div> */}
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Rahbar
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={form.leaderInner}
                onChange={(e) => handleChange("leaderInner", e.target.value)}
                placeholder="Bo‘sh qoldirsangiz, asosiy rahbar olinadi"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Tema (uzbek)
            </label>
            <textarea
              rows={2}
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
              value={form.topicUz}
              onChange={(e) => handleChange("topicUz", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Tema (english)
              </label>
              <textarea
                rows={2}
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={form.topicEn}
                onChange={(e) => handleChange("topicEn", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Tema (rus)
              </label>
              <textarea
                rows={2}
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={form.topicRu}
                onChange={(e) => handleChange("topicRu", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Guruh raqami
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={form.group}
                onChange={(e) => handleChange("group", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Talaba F.I.O *
              </label>
              <input
                type="text"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
                value={form.student}
                onChange={(e) => handleChange("student", e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="px-4 py-1.5 text-xs rounded-md bg-slate-900 text-white hover:bg-slate-800"
            >
              Saqlash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
