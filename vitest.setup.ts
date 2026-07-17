import '@testing-library/jest-dom/vitest'

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-expect-error - polyfill simplificado só pro ambiente de teste
globalThis.IntersectionObserver = IntersectionObserverMock

if (!window.matchMedia) {
  // @ts-expect-error - polyfill simplificado só pro ambiente de teste
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}
