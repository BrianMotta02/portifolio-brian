import '@testing-library/jest-dom/vitest'

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-expect-error - polyfill simplificado só pro ambiente de teste
globalThis.IntersectionObserver = IntersectionObserverMock
