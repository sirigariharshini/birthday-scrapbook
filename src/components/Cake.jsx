import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { useState } from 'react'

export default function Cake() {
  const [lit, setLit] = useState(true)
  const [celebrated, setCelebrated] = useState(false)

  const celebrate = () => {
    setLit(false)
    setCelebrated(true)
    confetti({ particleCount: 130, spread: 85, origin: { y: 0.68 }, colors: ['#f4a8b8', '#f6d9a8', '#c9b5d9', '#ffffff'] })
    setTimeout(() => confetti({ particleCount: 75, angle: 60, spread: 55, origin: { x: 0.1, y: 0.7 } }), 250)
    setTimeout(() => confetti({ particleCount: 75, angle: 120, spread: 55, origin: { x: 0.9, y: 0.7 } }), 450)
  }

  return (
    <div className="cake-wrap">
      <div className="cake-sparkle sparkle-one">✦</div>
      <div className="cake-sparkle sparkle-two">✧</div>
      <div className="cake">
        <div className="candle-row">
          {[0,1,2].map(n => <div className="candle" key={n}><span className={`flame ${lit ? '' : 'out'}`}/></div>)}
        </div>
        <div className="cake-top"/>
        <div className="cake-body"><span>♡</span><span>♡</span><span>♡</span></div>
        <div className="cake-plate"/>
      </div>
      <p className="cake-caption">{celebrated ? 'Your wish is on its way ✨' : 'Make a wish, birthday star.'}</p>
      <button className="pill-button cake-button" onClick={celebrate}>{celebrated ? 'Wish made! ♡' : 'Blow out the candles'}</button>
    </div>
  )
}
