/**
 * Minimal, provider-free toast. Creates a single polite live-region container
 * on first use and shows a transient message — used for command-palette copy
 * confirmations and soft error feedback. Deliberately tiny: no state library,
 * no context, safe to call from anywhere.
 */
let container: HTMLDivElement | null = null;

function getContainer(): HTMLDivElement {
  if (container && document.body.contains(container)) {
    return container;
  }
  container = document.createElement("div");
  container.className = "app-toast-region";
  container.setAttribute("role", "status");
  container.setAttribute("aria-live", "polite");
  document.body.appendChild(container);
  return container;
}

export function showToast(message: string, durationMs = 2400): void {
  if (typeof document === "undefined") return;
  const region = getContainer();
  const toast = document.createElement("div");
  toast.className = "app-toast";
  toast.textContent = message;
  region.appendChild(toast);

  // Trigger the enter transition on the next frame.
  requestAnimationFrame(() => toast.classList.add("app-toast-in"));

  window.setTimeout(() => {
    toast.classList.remove("app-toast-in");
    window.setTimeout(() => toast.remove(), 220);
  }, durationMs);
}
