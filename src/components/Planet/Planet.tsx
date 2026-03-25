import { continents } from '../../data/continents'
import './Planet.css'

interface PlanetProps {
  onContinentClick?: (continentId: string) => void
}

export default function Planet({ onContinentClick }: PlanetProps) {
  const handleContinentClick = (continentId: string) => {
    if (onContinentClick) {
      onContinentClick(continentId)
    }
  }

  return (
    <div className="planet-container">
      <div className="planet animate-planet-rotate">
        {/* 星球光晕 */}
        <div className="planet-aura"></div>
        
        <div className="planet-surface">
          <svg viewBox="0 0 200 200" className="planet-svg">
            <defs>
              {/* 魔法星球渐变 */}
              <radialGradient id="planetGradient" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#9d4edd" />
                <stop offset="25%" stopColor="#7b2cbf" />
                <stop offset="50%" stopColor="#5a189a" />
                <stop offset="75%" stopColor="#3c096c" />
                <stop offset="100%" stopColor="#240046" />
              </radialGradient>
              
              {/* 魔法光晕滤镜 */}
              <filter id="magicGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              
              {/* 阴影滤镜 */}
              <filter id="dropShadow">
                <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.4"/>
              </filter>
            </defs>
            
            {/* 星球主体 */}
            <circle 
              cx="100" 
              cy="100" 
              r="90" 
              fill="url(#planetGradient)" 
              filter="url(#dropShadow)"
              className="planet-body"
            />

            {/* 魔法环 */}
            <ellipse
              cx="100"
              cy="100"
              rx="95"
              ry="95"
              fill="none"
              stroke="rgba(224, 195, 252, 0.3)"
              strokeWidth="1"
              className="magic-ring"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="85"
              ry="85"
              fill="none"
              stroke="rgba(142, 197, 252, 0.2)"
              strokeWidth="0.5"
              className="magic-ring-inner"
            />

            {/* 大陆 */}
            {continents.map((continent, index) => {
              const positions = [
                { cx: 70, cy: 60, rx: 32, ry: 26 },
                { cx: 135, cy: 85, rx: 28, ry: 24 },
                { cx: 100, cy: 140, rx: 34, ry: 28 },
                { cx: 55, cy: 125, rx: 26, ry: 22 },
              ]
              const pos = positions[index]
              return (
                <g
                  key={continent.id}
                  className="continent-group"
                  onClick={() => handleContinentClick(continent.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* 大陆光晕 */}
                  <ellipse
                    cx={pos.cx}
                    cy={pos.cy}
                    rx={pos.rx + 3}
                    ry={pos.ry + 3}
                    fill={continent.color}
                    opacity="0.3"
                    filter="url(#magicGlow)"
                  />
                  {/* 大陆主体 */}
                  <ellipse
                    cx={pos.cx}
                    cy={pos.cy}
                    rx={pos.rx}
                    ry={pos.ry}
                    fill={continent.color}
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth="1.5"
                    opacity="0.95"
                    className="continent-land"
                  />
                  {/* 大陆图标 */}
                  <text
                    x={pos.cx}
                    y={pos.cy + 7}
                    textAnchor="middle"
                    fontSize="20"
                    style={{ pointerEvents: 'none' }}
                    filter="url(#dropShadow)"
                  >
                    {continent.icon}
                  </text>
                </g>
              )
            })}

            {/* 星球高光 */}
            <ellipse
              cx="75"
              cy="70"
              rx="40"
              ry="30"
              fill="rgba(255, 255, 255, 0.08)"
              className="planet-highlight"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}