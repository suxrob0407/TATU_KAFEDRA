// src/components/TeacherTypeTabs.jsx
export default function TeacherTypeTabs({ types, activeType, onChange }) {
  return (
    <div className="flex justify-center pt-5 pb-6">
      <div className="flex items-center space-x-8">
        {types.map((type) => {
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => onChange(type.id)}
              className={
                "px-10 py-3 rounded-2xl text-sm font-medium transition " +
                (isActive
                  ? "bg-slate-900 text-white shadow"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200")
              }
            >
              {type.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
