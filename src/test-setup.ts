import "@testing-library/jest-dom/vitest";

// jsdom 31 removed Range.prototype.getBoundingClientRect, which react-aria's
// text-measurement utilities call when measuring the caret position.
if (typeof Range.prototype.getBoundingClientRect !== "function") {
  Range.prototype.getBoundingClientRect = () =>
    ({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: 0,
      height: 0,
      toJSON: () => ({}),
    }) as DOMRect;
}

// jsdom has no ResizeObserver; TruncatedText (and any layout-measuring
// component) needs one to mount in tests.
if (typeof globalThis.ResizeObserver === "undefined") {
  class ResizeObserverStub implements ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;
}
