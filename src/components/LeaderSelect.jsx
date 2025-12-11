import { useState } from "react";

function LeaderSelect({ value, onChange, leaderOptions, placeholder }) {
  const [open, setOpen] = useState(false);

  const selectedLabel =
    value || placeholder || "Asosiy rahbar (ustida kiritiladi)";

  return (
    <div className="relative">
      {/* Tana – bosiladigan button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="
          w-full text-left
          border border-slate-300 rounded-md
          bg-white px-3 pr-8 py-2 text-sm text-slate-800
          hover:border-slate-400
          focus:outline-none focus:ring-1 focus:ring-slate-400
          flex items-center justify-between
        "
      >
        <span className="truncate">{selectedLabel}</span>
        <span className="ml-2 text-[10px] text-slate-400">▼</span>
      </button>

      {/* Dropdown ro‘yxat – butunlay biz chizamiz */}
      {open && (
        <div
          className="
            absolute z-50 mt-1 w-full
            rounded-xl border border-slate-200 bg-white
            shadow-lg max-h-60 overflow-auto
          "
        >
          {/* Placeholder – asosiy rahbar */}
          <div
            className="px-3 py-2 text-xs text-slate-500 hover:bg-slate-50 cursor-pointer"
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
          >
            Asosiy rahbar (ustida kiritiladi)
          </div>

          {/* Options */}
          {leaderOptions.map((name) => (
            <div
              key={name}
              className={`
                px-3 py-2 text-sm cursor-pointer
                hover:bg-slate-100
                ${value === name ? "bg-slate-100 text-white" : "text-slate-800"}
              `}
              onClick={() => {
                onChange(name);
                setOpen(false);
              }}
            >
              {name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default  LeaderSelect