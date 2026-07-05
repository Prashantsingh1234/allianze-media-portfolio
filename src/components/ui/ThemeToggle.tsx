import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useMounted } from "@/hooks/useMounted";

export function ThemeToggle() {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Magnetic strength={0.3}>
      <Button
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        disabled={!mounted}
        onClick={() => setTheme(isDark ? "light" : "dark")}
        size="icon"
        type="button"
        variant="ghost"
      >
        {isDark ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
      </Button>
    </Magnetic>
  );
}
