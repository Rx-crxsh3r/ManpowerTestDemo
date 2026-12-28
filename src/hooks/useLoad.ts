import { useEffect, useState } from "react";
import { errorMessage } from "../api";

/** `loader` must be a stable function, or it will reload on every render. */
export function useLoad<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let current = true;
    loader()
      .then((loaded) => {
        if (!current) return;
        setData(loaded);
        setError("");
      })
      .catch((err) => {
        if (current) setError(errorMessage(err, "Could not load this list. Please try again."));
      });
    return () => {
      current = false;
    };
  }, [loader, reloadKey]);

  return { data, error, reload: () => setReloadKey((k) => k + 1) };
}
