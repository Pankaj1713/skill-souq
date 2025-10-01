import { useEffect, useState } from "react";

/**
 * Returns elapsed time (in seconds) since a given start date.
 */
export function useElapsedTime(createdAt: string | Date) {
  const start = new Date(createdAt).getTime();
  const [elapsed, setElapsed] = useState(() =>
    Math.floor((Date.now() - start) / 1000)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [start]);

  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;

  return { hours, minutes, seconds };
}
