import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_ROWS_BY_TYPE } from "../data/thesisData";

const STORAGE_KEY = "thesisRowsByType_v1";
const ThesisContext = createContext(null);

export function ThesisProvider({ children }) {
  const [rowsByType, setRowsByType] = useState(() => {
    if (typeof window === "undefined") return INITIAL_ROWS_BY_TYPE;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ROWS_BY_TYPE;
    } catch (e) {
      console.error("LocalStorage parse error:", e);
      return INITIAL_ROWS_BY_TYPE;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rowsByType));
    } catch (e) {
      console.error("LocalStorage save error:", e);
    }
  }, [rowsByType]);

  const addRows = (type, newRows) => {
    if (!type || !Array.isArray(newRows) || newRows.length === 0) return;
    setRowsByType((prev) => {
      const copy = { ...prev };
      copy[type] = [...(copy[type] || []), ...newRows];
      return copy;
    });
  };
  const updateRow = (type, uid, patch) => {
    if (!type || !uid) return;
    setRowsByType((prev) => {
      const copy = { ...prev };
      copy[type] = (copy[type] || []).map((r) =>
        r.uid === uid ? { ...r, ...patch } : r
      );
      return copy;
    });
  };

  const deleteRow = (type, uid) => {
    if (!type || !uid) return;
    setRowsByType((prev) => {
      const copy = { ...prev };
      copy[type] = (copy[type] || []).filter((r) => r.uid !== uid);
      return copy;
    });
  };

  return (
    <ThesisContext.Provider
      value={{ rowsByType, addRows, updateRow, deleteRow }}
    >
      {children}
    </ThesisContext.Provider>
  );
}

export function useThesis() {
  const ctx = useContext(ThesisContext);
  if (!ctx) throw new Error("useThesis must be used within ThesisProvider");
  return ctx;
}
