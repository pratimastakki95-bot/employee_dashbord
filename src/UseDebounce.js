import { useRef, useEffect } from "react";

export default function UseDebounce(callback, delay) {
  const handlerRef = useRef();

  useEffect(() => {
    return () => clearTimeout(handlerRef.current);
  }, []);

  return (...args) => {
    clearTimeout(handlerRef.current);
    handlerRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
