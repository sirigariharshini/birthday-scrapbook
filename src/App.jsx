
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Volume2,
  VolumeX,
  Sparkles,
  Camera,
  ArrowDown
} from 'lucide-react'

import Polaroid from './components/Polaroid.jsx'
import Letter from './components/Letter.jsx'
import Cake from './components/Cake.jsx'
import {
  birthdayPerson,
  memories,
  reasons,
  letterParagraphs
} from './data.js'

const FloatingDecor = () => (
  <div className="floating-decor" aria-hidden="true">
    <span className="decor d1">✿</span>
    <span className="decor d2">♡</span>
    <span className="decor d3">✧</span>
    <span className="decor d4">୨୧</span>
    <span className="decor d5">✦</span>
    <span className="decor d6">♡</span>
  </div>
)

function App() {
  const [letterOpen, setLetterOpen] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [revealed, setRevealed] = useState([])
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const audioRef = useRef(null)

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (musicOn) {
      audioRef.current.pause()
      setMusicOn(false)
    } else {
      try {
        await audioRef.current.play()
        setMusicOn(true)
      } catch {
        alert('Add your music file at public/music/song.mp3 first!')
      }
    }
  }

  const revealReason = (index) => {
    setRevealed(old =>
      old.includes(index)
        ? old.filter(item => item !== index)
        : [...old, index]
    )
  }

  return (
    <main>
      <audio ref={audioRef} src="public/music/the_mountain-happy-birthday-508020.mp3" loop />

      {/* MUSIC BUTTON */}
      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label="Toggle background music"
      >
        {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{musicOn ? 'music on' : 'music off'}</span>
      </button>

      {/* HERO */}
      <section className="hero section-shell" id="top">
        <FloatingDecor />

        <div className="hero-topline">
          <span>THE LITTLE BIRTHDAY EDITION</span>
          <span>✿ 29.12.2026 ✿</span>
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">
            <Sparkles size={14} />
            TODAY IS ALL ABOUT YOU
            <Sparkles size={14} />
          </span>

          <h1>
            Happy birthday,
            <br />
            <em>{birthdayPerson.name}!</em>
          </h1>

          <p className="hero-subtitle">
            Eight years of friendship, endless gossip and a million memories.
            And we're nowhere near done making more.
          </p>

          <a className="pill-button hero-button" href="#memories">
            enter our little world <ArrowDown size={15} />
          </a>

          <div className="hero-note">
            made with a whole lot of love <Heart size={13} fill="currentColor" />
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-card"
          initial={{ opacity: 0, rotate: 8, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 5, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <div className="hero-photo-frame">
            <img
              src="/photos/file1.jpeg"
              alt="Birthday best friend"
              onError={e => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentElement.classList.add('photo-placeholder')
              }}
            />
            <span className="photo-placeholder-text">
              add your
              <br />
              favourite photo ♡
            </span>
          </div>
          <span>my favourite curly-haired human</span>
        </motion.div>

        <div className="hero-bottom">
          <span>SCROLL A LITTLE</span>
          <span>↓</span>
          <span>MORE LOVE BELOW</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro section-shell">
        <span className="section-kicker">A NOTE BEFORE WE BEGIN</span>

        <h2>
          Countless stories,
          <br />
          <em>and still my favourite human.</em>
        </h2>

        <p>
          From random conversations to endless gossip sessions, from silly
          laughs to the moments that actually mattered — somehow, you became
          one of my favourite parts of life. And I wouldn't trade that for
          anything.
        </p>

        <div className="tiny-flower">✿</div>
      </section>

      {/* MEMORIES */}
      <section className="memories section-shell" id="memories">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              THE CAMERA ROLL I LOVE MOST
            </span>

            <h2>
              Little moments,
              <br />
              <em>forever favourites.</em>
            </h2>
          </div>

          <span className="hand-note">
            a few of our
            <br />
            million memories ↘
          </span>
        </div>

        <div className="polaroid-grid">
          {memories.map((memory, index) => (
            <Polaroid
              key={memory.file}
              memory={memory}
              index={index}
              onClick={() => setSelectedPhoto(memory)}
            />
          ))}
        </div>

        <p className="gallery-footnote">
          <Camera size={15} />
          proof that we actually have a life outside gossip
        </p>
      </section>

      {/* REASONS */}
      <section className="reasons section-shell">
        <div className="center-heading">
          <span className="section-kicker">
            A VERY SHORT LIST (THERE ARE MANY MORE)
          </span>

          <h2>
            Reasons you're <em>my person.</em>
          </h2>

          <p>Tap each little card. Don't get too emotional now. ♡</p>
        </div>

        <div className="reason-grid">
          {reasons.map(([title, message], index) => (
            <motion.button
              className={`reason-card ${
                revealed.includes(index) ? 'is-revealed' : ''
              }`}
              key={title}
              onClick={() => revealReason(index)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="reason-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <AnimatePresence mode="wait">
                {revealed.includes(index) ? (
                  <motion.span
                    key="message"
                    className="reason-message"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {message}
                  </motion.span>
                ) : (
                  <motion.span
                    key="title"
                    className="reason-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {title}
                  </motion.span>
                )}
              </AnimatePresence>

              <span className="reason-tap">
                {revealed.includes(index)
                  ? 'tap to close'
                  : 'tap to reveal ♡'}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* LETTER */}
      <section className="letter-section section-shell">
        <div className="letter-copy">
          <span className="section-kicker">SOMETHING FROM THE HEART</span>

          <h2>
            For you,
            <br />
            <em>with all my love.</em>
          </h2>

          <p>
            There are probably a thousand things I could say, but I'll leave
            a few here for you. Open this whenever you need a little reminder
            of how much you mean to me.
          </p>

          <span className="letter-doodle">xoxo ♡</span>
        </div>

        <Letter
          open={letterOpen}
          setOpen={setLetterOpen}
          paragraphs={letterParagraphs}
          name={birthdayPerson.nickname}
        />
      </section>

      {/* BIRTHDAY CAKE */}
      <section className="cake-section section-shell">
        <span className="section-kicker">THE MOST IMPORTANT PART</span>

        <h2>
          Make a wish, <em>birthday girl.</em>
        </h2>

        <p>
          Close your eyes, make a wish and blow out those candles.
          The universe better be listening today.
        </p>

        <Cake />
      </section>

      {/* FINAL MESSAGE */}
      <section className="final-section section-shell">
        <div className="final-sticker">୨୧</div>

        <span className="section-kicker">ONE LAST THING</span>

        <h2>
          Here's to you,
          <br />
          <em>and all the magic ahead.</em>
        </h2>

        <p>
          Here's to all the chapters still waiting for us. I hope you're
          beside me through the random plans, big dreams, stupid laughs
          and everything in between. Keep being kind, keep singing that
          beautiful voice of yours, and keep being unapologetically YOU.
        </p>

        <div className="final-signature">
          love you endlessly <Heart size={15} fill="currentColor" />
        </div>

        <a href="#top" className="back-top">
          back to the beginning ↑
        </a>
      </section>

      <footer>
        MADE WITH ♡, A LITTLE PIXIE DUST & TOO MANY PHOTOS · 2026
      </footer>

      {/* EXPANDED PHOTO MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="modal-backdrop photo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="expanded-photo"
              initial={{ scale: 0.85, rotate: -3 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
              >
                ×
              </button>

              <img
                src={`/photos/${selectedPhoto.file}`}
                alt={selectedPhoto.caption}
              />

              <p>{selectedPhoto.caption}</p>
              <small>{selectedPhoto.date}</small>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
