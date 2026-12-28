import { motion } from 'framer-motion'

export default function Polaroid({ memory, index, onClick }) {
  const rotation = [-5, 3, -2, 4, -4, 2, -3, 5, -1, 3][index % 10]
  return (
    <motion.button
      className="polaroid"
      style={{ '--tilt': `${rotation}deg` }}
      initial={{ opacity: 0, y: 28, rotate: rotation - 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      whileHover={{ y: -9, rotate: 0, scale: 1.035 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      onClick={onClick}
      aria-label={`Open memory: ${memory.caption}`}
    >
      <div className="polaroid-photo">
        <img
          src={`/photos/${memory.file}`}
          alt={memory.caption}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
            event.currentTarget.parentElement.classList.add('photo-placeholder')
          }}
        />
        <span className="photo-placeholder-text">your photo<br/>goes here ♡</span>
      </div>
      <span className="polaroid-caption">{memory.caption}</span>
      <span className="polaroid-date">{memory.date}</span>
    </motion.button>
  )
}
