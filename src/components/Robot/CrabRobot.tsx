import { useState, useEffect, useRef } from 'react'
import { AnimationState } from '../../types'
import './CrabRobot.css'

const messages = [
  '欢迎来到球长的星球！✨',
  '蟹蟹在这里！🦀',
  '你好呀！我是蟹蟹~',
  '点击我可以打招呼哦！',
  '这个星球超棒的！🌟',
  '来逛逛大陆吧~',
]

export default function CrabRobot() {
  const [position, setPosition] = useState({ x: 50, y: 70 })
  const [animation, setAnimation] = useState<AnimationState>('idle')
  const [message, setMessage] = useState('')
  const [showBubble, setShowBubble] = useState(false)
  const [facingRight, setFacingRight] = useState(true)
  const [clickCount, setClickCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const walkInterval = setInterval(() => {
      setPosition(prev => {
        const newX = prev.x + (Math.random() - 0.5) * 25
        if (newX > 80) setFacingRight(false)
        if (newX < 20) setFacingRight(true)
        return {
          x: Math.max(10, Math.min(85, newX)),
          y: 65 + Math.random() * 15
        }
      })
    }, 2500)

    return () => clearInterval(walkInterval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const mouseX = ((e.clientX - rect.left) / rect.width) * 100
      const mouseY = ((e.clientY - rect.top) / rect.height) * 100

      const crabX = position.x
      const crabY = position.y
      const distance = Math.sqrt(Math.pow(mouseX - crabX, 2) + Math.pow(mouseY - crabY, 2))

      if (distance < 20) {
        setAnimation('follow')
        setFacingRight(mouseX > crabX)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [position])

  useEffect(() => {
    if (animation === 'follow') {
      const timeout = setTimeout(() => setAnimation('idle'), 1000)
      return () => clearTimeout(timeout)
    }
  }, [animation])

  const handleClick = () => {
    setClickCount(prev => prev + 1)

    if (clickCount >= 2) {
      setAnimation('shy')
      showMessage('呜呜，不要戳我啦！害羞~')
      setClickCount(0)
    } else {
      setAnimation('wave')
      showMessage(messages[Math.floor(Math.random() * messages.length)])
    }

    setTimeout(() => setAnimation('idle'), 1000)
  }

  const showMessage = (msg: string) => {
    setMessage(msg)
    setShowBubble(true)
    setTimeout(() => setShowBubble(false), 2800)
  }

  const getAnimationClass = () => {
    switch (animation) {
      case 'walk': return 'animate-walk'
      case 'follow': return 'animate-sway'
      case 'wave': return 'animate-wave'
      case 'shy': return 'animate-shy'
      default: return 'animate-blink'
    }
  }

  return (
    <div ref={containerRef} className="crab-container">
      <div
        className={`crab-wrapper ${getAnimationClass()}`}
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: `scaleX(${facingRight ? 1 : -1})`
        }}
        onClick={handleClick}
      >
        <div className={`speech-bubble ${showBubble ? 'animate-bubble' : ''}`}>
          {message}
        </div>

        <svg viewBox="0 0 120 100" className="crab-svg">
          <ellipse cx="60" cy="68" rx="38" ry="28" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="3"/>
          <ellipse cx="60" cy="68" rx="32" ry="22" fill="#FFAB91"/>

          <ellipse cx="42" cy="35" rx="14" ry="14" fill="#FFE0B2" stroke="#2D1B0E" strokeWidth="3"/>
          <ellipse cx="78" cy="35" rx="14" ry="14" fill="#FFE0B2" stroke="#2D1B0E" strokeWidth="3"/>

          <circle cx="42" cy="32" r="6" fill="#2D1B0E" className="crab-eye"/>
          <circle cx="78" cy="32" r="6" fill="#2D1B0E" className="crab-eye"/>
          <circle cx="44" cy="30" r="2.5" fill="#FFFFFF"/>
          <circle cx="80" cy="30" r="2.5" fill="#FFFFFF"/>

          <ellipse cx="34" cy="42" rx="7" ry="5" fill="#FF8A80" opacity="0.7"/>
          <ellipse cx="86" cy="42" rx="7" ry="5" fill="#FF8A80" opacity="0.7"/>

          <ellipse cx="22" cy="60" rx="10" ry="7" fill="#FFE0B2" stroke="#2D1B0E" strokeWidth="2.5"/>
          <ellipse cx="98" cy="60" rx="10" ry="7" fill="#FFE0B2" stroke="#2D1B0E" strokeWidth="2.5"/>

          <ellipse cx="14" cy="54" rx="7" ry="4" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>
          <ellipse cx="106" cy="54" rx="7" ry="4" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>

          <ellipse cx="36" cy="92" rx="7" ry="5" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>
          <ellipse cx="52" cy="95" rx="6" ry="4" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>
          <ellipse cx="68" cy="95" rx="6" ry="4" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>
          <ellipse cx="84" cy="92" rx="7" ry="5" fill="#FF6B35" stroke="#2D1B0E" strokeWidth="2"/>

          <path d="M 60 82 Q 55 75 60 68 Q 65 75 60 82" fill="#FF8A80" opacity="0.6"/>
        </svg>
      </div>
    </div>
  )
}