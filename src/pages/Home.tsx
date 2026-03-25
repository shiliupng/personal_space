import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Planet from '../components/Planet/Planet'
import { continents } from '../data/continents'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [particles, setParticles] = useState<Array<{ x: number; y: number; delay: number; size: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 4 + 2,
    }))
    setParticles(newParticles)
  }, [])

  const handleContinentClick = (continentId: string) => {
    setIsTransitioning(true)
    setTimeout(() => {
      navigate(`/continent/${continentId}`)
    }, 500)
  }

  return (
    <div className={`home-page ${isTransitioning ? 'page-exit' : 'page-enter'}`}>
      <main className="home-main">
        {/* 左侧 - 魔法星球 */}
        <div className="home-left">
          <div className="planet-wrapper">
            <Planet onContinentClick={handleContinentClick} />
          </div>
          <div className="planet-info">
            <h1 className="planet-title gradient-text">魔法星球</h1>
            <p className="planet-subtitle">点击大陆开启探索之旅</p>
          </div>
        </div>

        {/* 右侧 - 深邃星空 */}
        <div className="home-right">
          {/* 魔法粒子 */}
          {particles.map((particle, index) => (
            <div
              key={index}
              className="magic-particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}

          {/* 魔法符文 */}
          <div className="rune rune-1">✦</div>
          <div className="rune rune-2">◈</div>
          <div className="rune rune-3">❖</div>
          <div className="rune rune-4">✧</div>

          {/* 大陆导航 */}
          <div className="continent-panel">
            <h2 className="panel-title gradient-text">探索大陆</h2>
            <div className="continent-list">
              {continents.map((c, index) => (
                <button
                  key={c.id}
                  className="continent-btn magic-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleContinentClick(c.id)}
                >
                  <span className="continent-icon">{c.icon}</span>
                  <div className="continent-info">
                    <span className="continent-name">{c.name}</span>
                    <span className="continent-desc">{c.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}