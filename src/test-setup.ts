import '@testing-library/jest-dom'

// Polyfill ResizeObserver for JSDOM (used by Ant Design Tabs and other components)
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
