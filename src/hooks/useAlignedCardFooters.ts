import { useLayoutEffect, type RefObject } from "react";

/**
 * Lines up the "More details" toggles (and so the closed cards' "Book with …"
 * buttons) across each visual row by giving shorter cards extra space above the
 * toggle. Cards keep their own height, so opening "More details" grows only that
 * card, and its details sit between the toggle and its button.
 */
export default function useAlignedCardFooters(ref: RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;

    const align = () => {
      const items = Array.from(grid.querySelectorAll<HTMLElement>(":scope > .t-card"))
        .map((card) => ({ card, btn: card.querySelector<HTMLElement>(".t-card__toggle") }))
        .filter((x): x is { card: HTMLElement; btn: HTMLElement } => x.btn !== null);

      items.forEach(({ btn }) => (btn.style.marginTop = ""));

      const rows = new Map<number, { btn: HTMLElement; bottom: number }[]>();
      for (const { card, btn } of items) {
        const cardTop = card.getBoundingClientRect().top;
        // Layout position, so a scroll-reveal transform mid-animation can't split a row
        const key = card.offsetTop;
        const row = rows.get(key) ?? [];
        row.push({ btn, bottom: btn.getBoundingClientRect().bottom - cardTop });
        rows.set(key, row);
      }

      for (const row of rows.values()) {
        const max = Math.max(...row.map((r) => r.bottom));
        row.forEach(({ btn, bottom }) => {
          if (max > bottom) btn.style.marginTop = `${max - bottom}px`;
        });
      }
    };

    align();
    const observer = new ResizeObserver(align);
    observer.observe(grid);
    document.fonts?.ready.then(align);
    return () => observer.disconnect();
  }, [ref]);
}
