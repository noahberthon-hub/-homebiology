"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useSearch(onSearch: (value: string) => void, delay = 300) {
  const [value, setValue] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleChange = useCallback(
    (newValue: string) => {
      setValue(newValue);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => onSearch(newValue), delay);
    },
    [onSearch, delay]
  );

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return { value, handleChange };
}
