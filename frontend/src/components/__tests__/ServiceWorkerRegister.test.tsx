import React from 'react'
import { render } from '@testing-library/react'
import ServiceWorkerRegister from '../ServiceWorkerRegister'

describe('ServiceWorkerRegister Component', () => {
  const mockRegister = jest.fn()
  const mockAddEventListener = jest.fn()
  const originalAddEventListener = window.addEventListener

  beforeEach(() => {
    jest.clearAllMocks()

    Object.defineProperty(navigator, 'serviceWorker', {
      value: {
        register: mockRegister
      },
      writable: true,
      configurable: true
    })

    window.addEventListener = mockAddEventListener
  })

  afterEach(() => {
    window.addEventListener = originalAddEventListener
    jest.restoreAllMocks()
  })

  test('renders nothing (returns null)', () => {
    const { container } = render(<ServiceWorkerRegister />)
    expect(container.firstChild).toBeNull()
  })

  test('registers service worker when supported', () => {
    mockRegister.mockResolvedValue({ scope: '/' })

    render(<ServiceWorkerRegister />)

    expect(mockAddEventListener).toHaveBeenCalledWith('load', expect.any(Function))

    const loadHandler = mockAddEventListener.mock.calls.find(call => call[0] === 'load')[1]
    loadHandler()

    expect(mockRegister).toHaveBeenCalledWith('/sw.js')
  })

  test('logs success message on successful registration', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    const mockRegistration = { scope: '/' }
    mockRegister.mockResolvedValue(mockRegistration)

    render(<ServiceWorkerRegister />)

    const loadHandler = mockAddEventListener.mock.calls.find(call => call[0] === 'load')[1] as () => Promise<void>
    await loadHandler()

    expect(consoleSpy).toHaveBeenCalledWith('Service Worker registered with scope:', '/')
    consoleSpy.mockRestore()
  })

  test('logs error message on failed registration', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    const mockError = new Error('Registration failed')
    mockRegister.mockRejectedValue(mockError)

    render(<ServiceWorkerRegister />)

    const loadHandler = mockAddEventListener.mock.calls.find(call => call[0] === 'load')[1] as () => Promise<void>
    await loadHandler()

    expect(consoleSpy).toHaveBeenCalledWith('Service Worker registration failed:', mockError)
    consoleSpy.mockRestore()
  })

  test('registers service worker only once', () => {
    mockRegister.mockResolvedValue({ scope: '/' })

    const { rerender } = render(<ServiceWorkerRegister />)

    const loadHandler = mockAddEventListener.mock.calls.find(call => call[0] === 'load')[1]
    loadHandler()

    expect(mockRegister).toHaveBeenCalledTimes(1)

    rerender(<ServiceWorkerRegister />)

    expect(mockRegister).toHaveBeenCalledTimes(1)
  })
})
