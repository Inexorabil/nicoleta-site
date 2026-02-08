import { useEffect, useMemo, useRef, useState } from "react"

/**
 * Nicoleta Valentine Website — polished + mobile safe
 * Assets in /public/assets/...
 */

const content = {
  name: "Nicoleta",
  emoji: "💗",

  intro: {
    overline: "For",
    title: "Am făcut ceva mic pentru tine.",
    subtitle:
      "Nu e mare lucru. Dar e făcut cu gândul la tine și cu un zâmbet.",
    hint: "Apasă Start. E un mini-experience de 2–3 minute 🙂",
  },

  cards: {
    title: "3 chestii (pe scurt)",
    subtitle: "Apasă pe carduri. Se deschid.",
    items: [
      {
        title: "Îmi place energia ta",
        text: "Aia calmă, care mă face să zâmbesc.",
        img: "/assets/cards/calm.jpg",
      },
      {
        title: "Îmi place cum vorbim",
        text: "Natural. Fără presiune.",
        img: "/assets/cards/talk.jpg",
      },
      {
        title: "Îmi place liniștea",
        text: "Cu tine nu simt stres aiurea.",
        img: "/assets/cards/quiet.jpg",
      },
    ],
  },

  gallery: {
    title: "Lucruri care îmi amintesc de tine",
    subtitle: "Nu trebuie poze împreună. Doar vibe.",
    items: [
      { src: "/assets/gallery/vibe1.jpg", caption: "Vibe-ul acesta." },
      { src: "/assets/gallery/vibe2.jpg", caption: "Căldura ta." },
      { src: "/assets/gallery/vibe3.jpg", caption: "afecțiunea pe care o oferi." },
    ],
  },

  quiz: {
    title: "Mini-quiz (serios, e cute)",
    subtitle: "Pick one:",
    options: [
      {
        label: "Cafea + plimbare",
        img: "/assets/quiz/coffee.jpg",
        reply: "Sună a plan bun. Cozy și simplu ☕🚶",
      },
      {
        label: "Film + pătură",
        img: "/assets/quiz/movie.jpg",
        reply: "Safe & warm. Aprob total 🍿🧸",
      },
      {
        label: "Surpriză",
        img: "/assets/quiz/surprise.jpg",
        reply: "Ok… îmi place curajul ăsta 😄🎁",
      },
    ],
  },

  letter: {
    title: "O scrisoare mică",
    subtitle: "Apasă pe plic.",
    envelopeImg: "/assets/letter/envelope.jpg",
    body:
      "Nu știu unde duce asta și e ok.\n" +
      "Știu doar că mi-a plăcut să te cunosc\n" +
      "și mi-a venit natural să fac asta.\n\n" +
      "Fără presiune. Doar cu zâmbet.\n" +
      "te pup <3🤍",
    sign: "— Alex",
  },

  end: {
    title: "Gata 🙂",
    text:
      "Dacă ai ajuns până aici: mulțumesc.\n" +
      "Sper să ajungi să mă cunoști mai bine și să rămâi alături de mine,\n" +
      "la bine și la greu si sper ca ti-a placut",
    madeBy: "Made by Cocutz aka Inexorabil ",
    audioSrc: "/assets/audio/love-song.mp3",
  },
}

function useTypewriter(text, enabled, speed = 16) {
  const [out, setOut] = useState("")
  useEffect(() => {
    if (!enabled) return
    setOut("")
    let i = 0
    const id = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, enabled, speed])
  return out
}

export default function App() {
  const steps = useMemo(() => ["Intro", "Cards", "Gallery", "Quiz", "Letter", "End"], [])
  const [step, setStep] = useState(0)

  const [choice, setChoice] = useState(null)
  const [openLetter, setOpenLetter] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const audioRef = useRef(null)

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  useEffect(() => {
    if (step !== 4) setOpenLetter(false)
    if (step === 5) {
      setConfetti(true)
      const t = setTimeout(() => setConfetti(false), 1400)
      return () => clearTimeout(t)
    }
  }, [step])

  useEffect(() => {
    if (step !== 5) return
    const a = audioRef.current
    if (!a) return
    const t = setTimeout(() => {
      a.volume = 0.85
      a.play().catch(() => {})
    }, 250)
    return () => clearTimeout(t)
  }, [step])

  const typed = useTypewriter(content.letter.body, step === 4 && openLetter, 15)

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Header step={step} steps={steps} setStep={setStep} />

        <section style={styles.shell}>
          <div style={{ animation: "fadeUp .30s ease both" }}>
            {step === 0 && <Intro onNext={next} />}
            {step === 1 && <Cards onNext={next} onBack={back} />}
            {step === 2 && <Gallery onNext={next} onBack={back} />}
            {step === 3 && (
              <Quiz choice={choice} setChoice={setChoice} onNext={next} onBack={back} />
            )}
            {step === 4 && (
              <Letter
                open={openLetter}
                setOpen={setOpenLetter}
                typed={typed}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 5 && <End audioRef={audioRef} onRestart={() => setStep(0)} />}
          </div>
        </section>

        <footer style={styles.footer}>
          made with vibes, not templates 🙂{" "}
          <span style={{ opacity: 0.35 }}>•</span>{" "}
          <span style={{ opacity: 0.75 }}>{content.end.madeBy}</span>
        </footer>
      </div>

      {confetti && <SoftConfetti />}
    </div>
  )
}

function Header({ step, steps, setStep }) {
  return (
    <div style={styles.header}>
      <div>
        <div style={styles.overline}>{content.intro.overline}</div>
        <div style={styles.titleRow}>
          <div style={styles.title}>{content.name}</div>
          <span style={styles.emoji}>{content.emoji}</span>
        </div>
      </div>

      <div style={styles.dots}>
        {steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            title={`Step ${i + 1}`}
            style={{
              ...styles.dot,
              background: i === step ? "#111" : "rgba(0,0,0,.14)",
              transform: i === step ? "scale(1.05)" : "scale(1)",
            }}
          />
        ))}
      </div>
    </div>
  )
}

function Intro({ onNext }) {
  return (
    <div>
      <div style={styles.hero}>
        <div style={styles.heroMini}>hey 🙂</div>
        <div style={styles.heroTitle}>{content.intro.title}</div>
        <div style={styles.heroSub}>{content.intro.subtitle}</div>
        <div style={styles.heroHint}>{content.intro.hint}</div>
      </div>

      <div style={styles.navRow}>
        <button style={styles.primaryBtn} onClick={onNext}>
          Start →
        </button>
        <button
          style={styles.secondaryBtn}
          onClick={() => alert("Ok 🙂 Revino când ai chef.")}
        >
          Mai târziu
        </button>
      </div>
    </div>
  )
}

function Cards({ onNext, onBack }) {
  return (
    <div>
      <h2 style={styles.h2}>{content.cards.title}</h2>
      <p style={styles.p}>{content.cards.subtitle}</p>

      <div className="grid3" style={{ marginTop: 16 }}>
        {content.cards.items.map((c, i) => (
          <details key={i} style={styles.tile}>
            <summary style={styles.summary}>
              <span>{c.title}</span>
              <span style={styles.tap}>(tap)</span>
            </summary>

            <img src={c.img} alt={c.title} style={styles.imgSafe} loading="lazy" decoding="async" />
            <div style={styles.tileText}>{c.text}</div>
          </details>
        ))}
      </div>

      <Nav onBack={onBack} onNext={onNext} />
    </div>
  )
}

function Gallery({ onNext, onBack }) {
  return (
    <div>
      <h2 style={styles.h2}>{content.gallery.title}</h2>
      <p style={styles.p}>{content.gallery.subtitle}</p>

      <div className="grid3" style={{ marginTop: 16 }}>
        {content.gallery.items.map((it, i) => (
          <figure key={i} style={styles.photoCard}>
            <img
              src={it.src}
              alt={it.caption}
              style={styles.photoSafe}
              loading="lazy"
              decoding="async"
            />
            <figcaption style={styles.caption}>{it.caption}</figcaption>
          </figure>
        ))}
      </div>

      <Nav onBack={onBack} onNext={onNext} />
    </div>
  )
}

function Quiz({ choice, setChoice, onNext, onBack }) {
  const picked = content.quiz.options.find((o) => o.label === choice)

  return (
    <div>
      <h2 style={styles.h2}>{content.quiz.title}</h2>
      <p style={styles.p}>{content.quiz.subtitle}</p>

      <div className="grid3" style={{ marginTop: 16 }}>
        {content.quiz.options.map((o) => {
          const active = choice === o.label
          return (
            <button
              key={o.label}
              onClick={() => setChoice(o.label)}
              style={{
                ...styles.tileBtn,
                borderColor: active ? "rgba(0,0,0,.35)" : "rgba(0,0,0,.10)",
                transform: active ? "translateY(-1px)" : "translateY(0)",
              }}
            >
              <img src={o.img} alt={o.label} style={styles.imgSafe} loading="lazy" decoding="async" />
              <div style={styles.quizLabel}>{o.label}</div>
              <div style={styles.quizMini}>{active ? "ales ✅" : "click"}</div>
            </button>
          )
        })}
      </div>

      {picked && (
        <div style={styles.replyBox}>
          <div style={{ fontWeight: 950 }}>Noted:</div>
          <div style={{ marginTop: 6 }}>{picked.reply}</div>
        </div>
      )}

      <Nav onBack={onBack} onNext={onNext} />
    </div>
  )
}

function Letter({ open, setOpen, typed, onNext, onBack }) {
  return (
    <div>
      <h2 style={styles.h2}>{content.letter.title}</h2>
      <p style={styles.p}>{content.letter.subtitle}</p>

      <div style={{ display: "grid", gap: 14, marginTop: 16 }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={content.letter.envelopeImg}
            alt="envelope"
            style={styles.envelopeImg}
            loading="lazy"
            decoding="async"
          />
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          style={{
            ...styles.envelopeBtn,
            animation: "floaty 2.6s ease-in-out infinite",
          }}
        >
          <div style={{ fontWeight: 950, fontSize: 14 }}>
            {open ? "close ✕" : "open ✉️"}
          </div>
          <div style={{ fontSize: 13, color: "rgba(0,0,0,.45)", marginTop: 4 }}>
            (nu mușcă)
          </div>
        </button>

        <div style={{ ...styles.letterBox, opacity: open ? 1 : 0.18 }}>
          <div style={styles.letterText}>{open ? typed : "…"}</div>
          <div style={{ marginTop: 12, fontWeight: 950 }}>{content.letter.sign}</div>
        </div>
      </div>

      <Nav onBack={onBack} onNext={onNext} />
    </div>
  )
}

function End({ audioRef, onRestart }) {
  return (
    <div>
      <h2 style={styles.h2}>{content.end.title}</h2>
      <p style={{ ...styles.p, whiteSpace: "pre-line", maxWidth: 760 }}>
        {content.end.text}
      </p>

      <div style={styles.endBox}>
        <div style={{ fontWeight: 950 }}>Play la final 🎶</div>
        <audio ref={audioRef} controls style={styles.audio}>
          <source src={content.end.audioSrc} type="audio/mpeg" />
        </audio>

        <div style={styles.madeBy}>{content.end.madeBy}</div>
      </div>

      <div style={styles.navRow}>
        <button style={styles.primaryBtn} onClick={onRestart}>
          Reia ↺
        </button>
      </div>
    </div>
  )
}

function Nav({ onBack, onNext }) {
  return (
    <div style={styles.navSpread}>
      <button style={styles.secondaryBtn} onClick={onBack}>
        ← Înapoi
      </button>
      <button style={styles.primaryBtn} onClick={onNext}>
        Mai departe →
      </button>
    </div>
  )
}

function SoftConfetti() {
  const pieces = Array.from({ length: 18 })
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
      {pieces.map((_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `-10px`,
            fontSize: 18 + Math.random() * 10,
            animation: `fall ${700 + Math.random() * 800}ms ease-out forwards`,
          }}
        >
          {Math.random() > 0.5 ? "✨" : "💗"}
        </span>
      ))}
      <style>{`
        @keyframes fall {
          to { transform: translateY(110vh) rotate(240deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

/**
 * ✅ IMPORTANT:
 * Fix pentru iPhone: nu mai folosim height fix.
 * Folosim aspect-ratio + height:auto => nu mai “strânge” imaginea.
 */
const styles = {
  page: {
    minHeight: "100vh",
    padding: 18,
    paddingBottom: 26,
  },
  container: {
    maxWidth: 980,
    margin: "0 auto",
    // safe padding pentru notch / Safari
    paddingLeft: "env(safe-area-inset-left)",
    paddingRight: "env(safe-area-inset-right)",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  overline: { fontSize: 12, color: "rgba(0,0,0,.45)" },
  titleRow: { display: "flex", alignItems: "center", gap: 10 },
  title: { fontSize: 34, fontWeight: 950, letterSpacing: -0.9 },
  emoji: { fontSize: 26, transform: "translateY(2px)" },

  dots: { display: "flex", gap: 8, alignItems: "center" },
  dot: { width: 10, height: 10, borderRadius: 999, border: 0, cursor: "pointer" },

  shell: {
    marginTop: 16,
    borderRadius: 22,
    background: "rgba(255,255,255,.74)",
    border: "1px solid rgba(0,0,0,.085)",
    boxShadow: "0 24px 80px rgba(0,0,0,.14)",
    backdropFilter: "blur(10px)",
    padding: 18,
  },

  hero: {
    borderRadius: 18,
    padding: 18,
    background:
      "linear-gradient(135deg, rgba(255,200,220,.85), rgba(220,232,255,.78))",
    border: "1px solid rgba(0,0,0,.06)",
  },
  heroMini: { fontSize: 14, color: "rgba(0,0,0,.55)" },
  heroTitle: { marginTop: 6, fontSize: 34, fontWeight: 980, letterSpacing: -1 },
  heroSub: { marginTop: 10, color: "rgba(0,0,0,.68)", lineHeight: 1.7, maxWidth: 760 },
  heroHint: { marginTop: 10, color: "rgba(0,0,0,.45)", fontSize: 13 },

  h2: { margin: 0, fontSize: 22, fontWeight: 980, letterSpacing: -0.2 },
  p: { marginTop: 8, marginBottom: 0, color: "rgba(0,0,0,.55)", lineHeight: 1.6 },

  tile: {
    borderRadius: 16,
    padding: 14,
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
  },
  summary: {
    cursor: "pointer",
    fontWeight: 980,
    display: "flex",
    justifyContent: "space-between",
    gap: 10,
    alignItems: "center",
  },
  tap: { fontWeight: 750, color: "rgba(0,0,0,.35)" },
  tileText: { marginTop: 10, color: "rgba(0,0,0,.65)", lineHeight: 1.6 },

  // ✅ imagini “safe” pentru mobile: aspect ratio, fără height fix
  imgSafe: {
    width: "100%",
    height: "auto",
    aspectRatio: "4 / 3",
    objectFit: "cover",
    borderRadius: 12,
    marginTop: 10,
    display: "block",
    border: "1px solid rgba(0,0,0,.06)",
  },

  photoCard: {
    borderRadius: 16,
    overflow: "hidden",
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
  },
  photoSafe: {
    width: "100%",
    height: "auto",
    aspectRatio: "4 / 3",
    objectFit: "cover",
    display: "block",
  },
  caption: { padding: 12, fontSize: 13, color: "rgba(0,0,0,.60)" },

  tileBtn: {
    borderRadius: 16,
    padding: 14,
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
    cursor: "pointer",
    textAlign: "left",
    transition: "transform .12s ease",
  },
  quizLabel: { fontWeight: 980, marginTop: 10 },
  quizMini: { marginTop: 6, fontSize: 13, color: "rgba(0,0,0,.45)" },

  replyBox: {
    marginTop: 14,
    borderRadius: 16,
    padding: 14,
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
    animation: "pop .18s ease both",
  },

  envelopeImg: {
    width: 170,
    height: "auto",
    borderRadius: 14,
    border: "1px solid rgba(0,0,0,.08)",
    boxShadow: "0 16px 44px rgba(0,0,0,.12)",
    display: "block",
  },
  envelopeBtn: {
    borderRadius: 18,
    padding: 18,
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
    cursor: "pointer",
    textAlign: "left",
  },
  letterBox: {
    borderRadius: 18,
    padding: 18,
    background: "rgba(255,255,255,.92)",
    border: "1px solid rgba(0,0,0,.10)",
  },
  letterText: {
    whiteSpace: "pre-line",
    lineHeight: 1.75,
    color: "rgba(0,0,0,.78)",
  },

  navSpread: {
    marginTop: 18,
    display: "flex",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
  },
  navRow: { display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" },

  primaryBtn: {
    border: 0,
    borderRadius: 14,
    padding: "11px 14px",
    background: "#111",
    color: "#fff",
    fontWeight: 980,
    cursor: "pointer",
  },
  secondaryBtn: {
    borderRadius: 14,
    padding: "11px 14px",
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
    fontWeight: 980,
    cursor: "pointer",
  },

  endBox: {
    marginTop: 14,
    borderRadius: 16,
    padding: 14,
    background: "rgba(255,255,255,.90)",
    border: "1px solid rgba(0,0,0,.10)",
  },
  audio: { marginTop: 10, width: "100%" },
  madeBy: { marginTop: 10, fontSize: 13, opacity: 0.75, fontWeight: 800 },

  footer: { marginTop: 14, fontSize: 12, color: "rgba(0,0,0,.45)" },
}
