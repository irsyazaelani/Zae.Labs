import * as React from "react";

export interface UseControllableStateParams<T> {
  value?: T;
  defaultValue: T;
  onChange?: (next: T) => void;
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateParams<T>): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [uncontrolled, setUncontrolled] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : uncontrolled;

  const currentRef = React.useRef(current);
  const onChangeRef = React.useRef(onChange);

  React.useLayoutEffect(() => {
    currentRef.current = current;
    onChangeRef.current = onChange;
  });

  const setValue = React.useCallback<React.Dispatch<React.SetStateAction<T>>>(
    (nextOrUpdater) => {
      const next =
        typeof nextOrUpdater === "function"
          ? (nextOrUpdater as (prev: T) => T)(currentRef.current)
          : nextOrUpdater;

      currentRef.current = next;
      if (!isControlled) {
        setUncontrolled(next);
      }
      onChangeRef.current?.(next);
    },
    [isControlled],
  );

  return [current, setValue];
}
