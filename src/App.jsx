// import { NavLink, Route, Routes } from "react-router-dom";
// import HomePage from "./pages/HomePage";
// import InfoPage from "./pages/InfoPage";

// export default function App() {
//   return (
//     // Butun app – ekran balandligida, tashqi scroll yo'q
//     <div className="h-screen bg-white flex flex-col overflow-hidden">
//       {/* TAB BAR */}
//       <div className="bg-[#35496d] flex-none shadow-sm">
//         <header className="pt-6 flex justify-center items-center pb-6">
//           <div className="w-full max-w-3xl px-4">
//             <div className="flex w-full rounded-3xl bg-slate-100 p-1 shadow-sm border border-slate-200">
//               <Tab to="/" label="Home" end />
//               <Tab to="/malumotlar" label="Ma'lumotlar" />
//               <Tab to="/tab3" label="Tab 3" />
//               <Tab to="/tab4" label="Tab 4" />
//             </div>
//           </div>
//         </header>
//       </div>

//       {/* PAGE CONTENT – scroll faqat shu yerda */}
//       <main className="flex-1 flex justify-center items-start pt-5 overflow-y-auto">
//         <div className="w-full  px-10 pb-10">
//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             <Route path="/malumotlar" element={<InfoPage />} />
//             <Route path="/tab3" element={<Placeholder title="Tab 3" />} />
//             <Route path="/tab4" element={<Placeholder title="Tab 4" />} />
//           </Routes>
//         </div>
//       </main>
//     </div>
//   );
// }

// function Tab({ to, label, end }) {
//   return (
//     <NavLink
//       to={to}
//       end={end}
//       className={({ isActive }) =>
//         [
//           "relative flex-1 text-center py-3 text-sm rounded-2xl transition-all",
//           isActive
//             ? "bg-white shadow-md text-slate-900 font-medium"
//             : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60",
//         ].join(" ")
//       }
//     >
//       {({ isActive }) => (
//         <div className="relative">
//           <span>{label}</span>
//           {isActive && (
//             <span className="absolute left-1/2 -bottom-1 h-0.5 w-10 -translate-x-1/2 rounded-full bg-sky-900" />
//           )}
//         </div>
//       )}
//     </NavLink>
//   );
// }

// function Placeholder({ title }) {
//   return (
//     <div className="text-center text-slate-400 text-sm py-10">
//       {title} uchun kontent hali tayyorlanmagan.
//     </div>
//   );
// }

import { NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import InfoPage from "./pages/InfoPage";
import AdminPage from "./pages/AdminPage"; // ➕ yangi sahifa
import { ThesisProvider } from "./context/ThesisContext";

export default function App() {
  return (
    <ThesisProvider>
      <div className="h-screen bg-white flex flex-col  overflow-hidden">
        {/* TAB BAR */}
        <div className="bg-[#35496d] flex-none shadow-sm">
          <header className="pt-6 flex justify-center items-center pb-6">
            <div className="w-full max-w-3xl px-4">
              <div className="flex w-full rounded-3xl bg-slate-100 p-1 shadow-sm border border-slate-200">
                <Tab to="/" label="Home" end />
                <Tab to="/malumotlar" label="Ma'lumotlar" />
                <Tab to="/admin" label="Admin panel" /> {/* 🔥 */}
              </div>
            </div>
          </header>
        </div>
        {/* PAGE CONTENT */}
        <main className="flex-1 flex justify-center items-start pt-5 overflow-y-auto">
          <div className="w-full max-w-12xl px-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/malumotlar" element={<InfoPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </ThesisProvider>
  );
}

function Tab({ to, label, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          "relative flex-1 text-center py-3 text-sm rounded-2xl transition-all",
          isActive
            ? "bg-white shadow-md text-slate-900 font-medium"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <div className="relative">
          <span>{label}</span>
          {isActive && (
            <span className="absolute left-1/2 -bottom-1 h-0.5 w-10 -translate-x-1/2 rounded-full bg-sky-900" />
          )}
        </div>
      )}
    </NavLink>
  );
}
