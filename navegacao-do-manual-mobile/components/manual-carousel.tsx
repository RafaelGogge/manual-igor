'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Hand, MapPin, X } from 'lucide-react'

const pages = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-nHyFMNy7TYywy1qCQCMZRQADw2u1RF.png',
    alt: 'Monograma dos noivos em fundo marrom',
    label: 'Monograma',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-Rfqu2zSAMe73AnObzqs6OooPp2Q3fv.png',
    alt: 'Capa do Manual de Madrinhas e Padrinhos',
    label: 'Capa',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-CaHswKAvIqoqJ2YFzdPuxpwr01mMUo.png',
    alt: 'Nosso dia: 18 de abril de 2027, às 15 horas',
    label: 'Nosso dia',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-SLElf3fUY5z6xbaDisMC8xAKoSpPCM.png',
    alt: 'Local da celebração: Cerimonial Fina Estampa Lounge, em Bicanga, Serra, Espírito Santo',
    label: 'Local',
    map: true,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-yDulAllcaGNaQbbDcC9SXzRvBNMG6Q.png',
    alt: 'Orientações de traje para a madrinha: vestido longo amarelo-manteiga',
    label: 'Madrinha',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-r5xMrnAbfBzmsBFaJs3hJm2p2XGeUb.png',
    alt: 'Orientações de traje para o padrinho: terno bege-médio',
    label: 'Padrinho',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-X3R6MMNM2vs6S0GElSYmFD6j4NfPEG.png',
    alt: 'Orientações para o grande dia: horário, cerimonialista, fotos e festa',
    label: 'Grande dia',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-ydRmsexVfQDukChphR5dIuI0JI8A5u.png',
    alt: 'Mensagem de carinho dos noivos para madrinhas e padrinhos',
    label: 'Uma mensagem',
  },
]

const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Cerimonial+Fina+Estampa+Lounge%2C+Rua+dos+Colibris%2C+146%2C+Bicanga%2C+Serra+-+ES'

export function ManualCarousel() {
  const [page, setPage] = useState(0)
  const [tutorialOpen, setTutorialOpen] = useState(true)
  const [ready, setReady] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const seen = window.localStorage.getItem('manual-tutorial-seen') === 'true'
    setTutorialOpen(!seen)
    setReady(true)
  }, [])

  const goTo = useCallback((next: number) => {
    setPage(Math.max(0, Math.min(pages.length - 1, next)))
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (tutorialOpen) return
      if (event.key === 'ArrowRight') goTo(page + 1)
      if (event.key === 'ArrowLeft') goTo(page - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, page, tutorialOpen])

  function closeTutorial() {
    window.localStorage.setItem('manual-tutorial-seen', 'true')
    setTutorialOpen(false)
  }

  function handleTouchStart(event: React.TouchEvent) {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function handleTouchEnd(event: React.TouchEvent) {
    const start = touchStart.current
    if (!start) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(page + (dx < 0 ? 1 : -1))
    }
    touchStart.current = null
  }

  return (
    <main className="manual-shell">
      <header className="manual-header">
        <p className="eyebrow">DANIELLY & IGOR</p>
        <h1>Manual dos padrinhos</h1>
        <p className="header-note">Um carinho para fazer parte do nosso grande dia</p>
      </header>

      <section className="album" aria-label="Manual digital de madrinhas e padrinhos">
        <div
          className="page-stage"
          data-has-map={pages[page].map ? 'true' : 'false'}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-live="polite"
        >
          <img
            className="page-blur-background"
            src={pages[page].src}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          <div className="page-frame" key={page}>
            <img
              className="manual-page-image"
              src={pages[page].src}
              alt={pages[page].alt}
              draggable={false}
            />
          </div>

          {ready && tutorialOpen && (
            <div className="tutorial-backdrop" role="presentation">
              <section className="tutorial-card" role="dialog" aria-modal="true" aria-labelledby="tutorial-title">
                <button className="tutorial-dismiss" aria-label="Fechar orientação" onClick={closeTutorial}>
                  <X size={18} />
                </button>
                <div className="swipe-illustration" aria-hidden="true">
                  <ArrowLeft size={22} />
                  <Hand className="hand-mark" size={28} strokeWidth={1.5} />
                  <ArrowRight size={22} />
                </div>
                <h2 id="tutorial-title">Como navegar pelo manual?</h2>
                <p>É muito simples! Deslize o dedo para a esquerda para avançar e para a direita para voltar às páginas.</p>
                <button className="understood-button" onClick={closeTutorial}>Entendi!</button>
              </section>
            </div>
          )}
        </div>

        <div className="album-controls">
          <button
            className="desktop-arrow"
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            aria-label="Página anterior"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="page-position" aria-label={`Página ${page + 1} de ${pages.length}`}>
            <div className="page-dots">
              {pages.map((item, index) => (
                <button
                  key={item.label}
                  className={`page-dot ${index === page ? 'is-active' : ''}`}
                  aria-label={`Ir para ${item.label}, página ${index + 1}`}
                  aria-current={index === page ? 'page' : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <span className="page-count">Página {page + 1} de {pages.length}</span>
          </div>
          <button
            className="desktop-arrow"
            onClick={() => goTo(page + 1)}
            disabled={page === pages.length - 1}
            aria-label="Próxima página"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        {pages[page].map && (
          <a className="map-button" href={MAP_URL} target="_blank" rel="noreferrer">
            <MapPin size={16} /> Abrir localização no Google Maps
          </a>
        )}
      </section>
      <p className="swipe-hint">Deslize para folhear</p>
    </main>
  )
}
