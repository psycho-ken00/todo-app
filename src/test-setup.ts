import '@testing-library/jest-dom'

// Polyfill ResizeObserver for JSDOM (used by Ant Design Tabs and other components)
;(globalThis as typeof globalThis & { ResizeObserver: unknown }).ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
