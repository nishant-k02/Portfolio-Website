import { useEffect, useState } from "react";
import PropTypes from "prop-types";

const FloatingActions = ({ onOpenPalette }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Résumé pill — bottom left */}
      <a
        href="/files/resume.pdf"
        download
        className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white py-2 pl-3 pr-4 text-xs text-ink-800 transition-[transform,opacity,border-color] duration-200 hover:border-black/25 dark:border-white/10 dark:bg-ink-900 dark:text-ink-100 dark:hover:border-white/25 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span className="material-symbols-rounded text-[16px] text-ink-500 dark:text-ink-400">download</span>
        Résumé
      </a>

      {/* Palette + back-to-top — bottom right */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 transition-[transform,opacity] duration-200 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Open quick navigation"
          className="hidden h-10 items-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-xs text-ink-700 transition-colors hover:border-black/25 dark:border-white/10 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-white/25 sm:inline-flex"
        >
          <span className="material-symbols-rounded text-[18px]">keyboard_command_key</span>
          Quick nav
          <kbd className="rounded border border-ink-200 px-1 py-0.5 font-mono text-[11px] dark:border-white/10">⌘K</kbd>
        </button>
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 bg-white text-ink-700 transition-colors hover:border-black/25 dark:border-white/10 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-white/25"
        >
          <span className="material-symbols-rounded text-[20px]">arrow_upward</span>
        </button>
      </div>
    </>
  );
};

FloatingActions.propTypes = {
  onOpenPalette: PropTypes.func.isRequired,
};

export default FloatingActions;
