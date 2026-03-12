import { useState, useEffect, useRef } from 'react'
import './index.css'

// ── Floating Hearts Background ──
function Hearts() {
  const hearts = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 12}s`,
    duration: `${8 + Math.random() * 8}s`,
    size: `${0.8 + Math.random() * 1.2}rem`,
    emoji: ['❤️', '🌹', '💕', '✨', '💗', '🌸'][Math.floor(Math.random() * 6)]
  }))

  return (
    <div className="hearts-container">
      {hearts.map(h => (
        <div
          key={h.id}
          className="heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.duration,
            fontSize: h.size
          }}
        >
          {h.emoji}
        </div>
      ))}
    </div>
  )
}

// ── Gold Divider ──
function Divider() {
  return <div className="gold-divider" />
}

// ── Page 1 — Landing ──
function LandingPage({ onNext }) {
  return (
    <div className="page landing-page">
      <Hearts />

      <p className="landing-subtitle">Sretan ti 8. Mart,</p>
      <p className="landing-title">Moja jedina</p>

      <Divider />

      <div className="landing-image-wrap">
        <img src="/bubica.jpg" alt="Bubica" />
      </div>

      <Divider />

      <p className="landing-message">
        Postoje trenuci koji se ne mogu opisati riječima,<br />
        ali danas, samo za tebe — pokušat ću. 🌹
      </p>

      <button className="gold-button" onClick={onNext}>
        Ljubav je na jedan klik
      </button>
    </div>
  )
}

// ── Page 2 — Us ──
function UsPage({ onNext }) {
  return (
    <div className="page us-page">
      <p className="us-title">Mi smo mi 💕</p>

      <Divider />

      <div className="us-images">
        <div className="us-img-wrap">
          <img src="/kiss_us.jpg" alt="Mi" />
        </div>

        <p className="us-message">
          Sedam i po godina. Svaki dan je bio dar.<br />
          Svaki osmijeh tvoj — moja najdraža slika.<br /><br />
          <em>Ti si mali kutić.</em> ✨
        </p>

        <div className="us-img-wrap">
          <img src="/happiness_us.jpg" alt="Sreća" />
        </div>
      </div>

      <Divider />

      <button className="gold-button" onClick={onNext}>
        Imam nešto da ti kažem
      </button>
    </div>
  )
}

// ── Page 3 — Love Letter ──
function LetterPage() {
  const letter = `Kutiću mali,

Želim da ti kažem da te volim najviše na svoj način. Mnogo toga se desilo ali moram reći da je život s tobom nešto najljepše što postoji.

Radujem se svakom jutru koje dočekam u našem krevetu i svakoj noći u kojoj utonem u san uz miris tvoje kose.

Život je jednostavno ljepši pored tebe i ovaj ludi svijet je ljepše mjesto za život.

Kao što Oliver kaže u pjesmi —
"Srića je tamo gdje si ti."`

  return (
    <div className="page letter-page">
      <div className="letter-img-wrap">
        <img src="/love_us.jpg" alt="Mi zajedno" />
      </div>

      <Divider />

      <p className="letter-title">Pismo za tebe</p>

      <Divider />

      <p className="letter-body">{letter}</p>

      <Divider />

      <p className="letter-signature">Tvoj Alen 🌹</p>

      <div style={{ marginTop: '30px' }}>
        <span className="heart-end">❤️</span>
      </div>
    </div>
  )
}

// ── App ──
export default function App() {
  const [page, setPage] = useState(0)

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  return (
    <>
      {/* Nav dots */}
      <div className="nav-dots">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`nav-dot ${page === i ? 'active' : ''}`}
            onClick={() => setPage(i)}
          />
        ))}
      </div>

      {page === 0 && <LandingPage onNext={() => setPage(1)} />}
      {page === 1 && <UsPage onNext={() => setPage(2)} />}
      {page === 2 && <LetterPage />}
    </>
  )
}
