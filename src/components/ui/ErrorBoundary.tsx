import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  onError?: (error: Error) => void
  fallback?: ReactNode
}

/** Bola komponentdagi xato butun sahifani buzmasligi uchun (masalan, demo yuklanmasa). */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('[portfolio] Komponent xatosi, zaxira ko‘rinish ishlatiladi:', error.message, info.componentStack)
    this.props.onError?.(error)
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
