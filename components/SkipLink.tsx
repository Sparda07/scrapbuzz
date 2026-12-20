"use client";

// "Skip to content" for keyboard users. A button, not a "#main" link, so the address bar never shows a #.
export default function SkipLink() {
  return (
    <button
      type="button"
      className="skip"
      onClick={() => {
        const main = document.getElementById("main");
        if (!main) return;
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
        main.scrollIntoView();
      }}
    >
      Skip to content
    </button>
  );
}
