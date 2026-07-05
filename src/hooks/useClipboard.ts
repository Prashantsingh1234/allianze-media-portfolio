import { useCallback, useState } from "react";

type CopyState = {
  copiedId: string | null;
  copy: (id: string, value: string) => Promise<void>;
};

export function useClipboard(resetDelay = 1800): CopyState {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = useCallback(
    async (id: string, value: string) => {
      try {
        await navigator.clipboard?.writeText(value);
        setCopiedId(id);
        window.setTimeout(() => setCopiedId(null), resetDelay);
      } catch {
        setCopiedId(null);
      }
    },
    [resetDelay],
  );

  return { copiedId, copy };
}
