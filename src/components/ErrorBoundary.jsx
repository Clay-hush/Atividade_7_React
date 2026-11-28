import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Erro ao renderizar a aplicação:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-[#f6f7f3] px-6 py-16 text-[#1e3028]">
          <section className="mx-auto max-w-3xl rounded-3xl border border-red-200 bg-white p-8 shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-red-700">Erro ao abrir a aplicação</p>
            <h1 className="mt-3 font-sans text-2xl font-bold">A renderização do Nexo foi interrompida.</h1>
            <p className="mt-4 text-sm text-[#46564c]">Abra o Console do navegador (F12) e compartilhe esta mensagem para localizar o ponto exato:</p>
            <pre className="mt-5 overflow-auto rounded-xl bg-[#17231d] p-4 text-sm text-white">{this.state.error.message || String(this.state.error)}</pre>
            <button className="mt-6 rounded-full bg-[#4b7558] px-5 py-3 text-sm font-bold text-white" onClick={() => window.location.reload()}>Recarregar aplicação</button>
          </section>
        </main>
      )
    }
    return this.props.children
  }
}
