function Pagination({ current, total, onChange }) {
  if (!total || total <= 1) {
    return <div className="text-[11px] text-slate-400 px-2 py-1">1 / 1</div>;
  }

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-1 py-1">
      <button
        className="px-2.5 py-1 text-[11px] rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
      >
        ‹
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={
            "px-2.5 py-1 text-[11px] rounded-md " +
            (p === current
              ? "bg-slate-900 text-white"
              : "text-slate-700 hover:bg-slate-100")
          }
        >
          {p}
        </button>
      ))}

      <button
        className="px-2.5 py-1 text-[11px] rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
        onClick={() => onChange(current + 1)}
        disabled={current === total}
      >
        ›
      </button>
    </div>
  );
}
export default Pagination;