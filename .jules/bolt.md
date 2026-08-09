# Bolt's Journal

## 2026-08-09 - [Scroll Listener to IntersectionObserver]
**Learning:** Attaching heavy callbacks to the window `scroll` event that perform layout-thrashing DOM measurements (like `getBoundingClientRect()`) for a list of items causes massive main-thread jank, dropping frames during scrolling. Using `IntersectionObserver` offloads visibility detection to the browser's optimized internal engine.
**Action:** Replace window scroll event list loops with `IntersectionObserver` to trigger card enter/reveal animations cleanly and performantly.
