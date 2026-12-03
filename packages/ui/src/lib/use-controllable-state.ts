import { useCallback, useState } from "react";

type UseControllableStateParams<T> = {
  prop?: T;
  defaultProp?: T;
  onChange?: (value: T) => void;
};

function useControllableState<T>({
  prop,
  defaultProp,
  onChange,
}: UseControllableStateParams<T>): [T, (value: T) => void] {
  const [uncontrolled, setUncontrolled] = useState(defaultProp as T);
  const controlled = prop !== undefined;
  const value = controlled ? (prop as T) : uncontrolled;

  const setValue = useCallback(
    (next: T) => {
      if (!controlled) {
        setUncontrolled(next);
      }
      onChange?.(next);
    },
    [controlled, onChange],
  );

  return [value, setValue];
}

export { useControllableState };