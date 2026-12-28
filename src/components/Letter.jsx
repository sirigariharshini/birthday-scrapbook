import { motion, AnimatePresence } from 'framer-motion'
import { Heart, X } from 'lucide-react'

export default function Letter({ open, setOpen, paragraphs, name }) {
  return (
    <>
      <motion.button className="envelope" onClick={() => setOpen(true)} whileHover={{ y: -7, rotate: -2 }} whileTap={{ scale: .97 }}>
        <span className="envelope-stamp">♡</span>
        <span className="envelope-flap" />
        <span className="envelope-label">a little letter for {name}</span>
        <span className="envelope-hint">tap to open</span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.article className="letter-paper" initial={{ opacity: 0, y: 35, scale: .92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .96 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close letter"><X size={19}/></button>
              <span className="tiny-label">OPEN WHEN YOU NEED A REMINDER</span>
              <h3>To my favourite human,</h3>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              <p className="letter-signoff">all my love, always <Heart size={15} fill="currentColor"/></p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
