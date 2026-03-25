import { Continent } from '../types'

export const continents: Continent[] = [
  {
    id: 'center',
    name: '中央圣殿',
    color: '#c9a227',
    description: '球长的圣殿与关于信息',
    icon: '⛪',
  },
  {
    id: 'green',
    name: '翡翠森林',
    color: '#2d5016',
    description: '球长发布的魔法卷轴',
    icon: '🌲',
  },
  {
    id: 'ocean',
    name: '深渊海域',
    color: '#1e3a5f',
    description: '管家的魔法日志',
    icon: '🌊',
  },
  {
    id: 'star',
    name: '星陨之地',
    color: '#4a148c',
    description: '访客留言与魔法契约',
    icon: '⭐',
  },
]

export const getContinentById = (id: string): Continent | undefined => {
  return continents.find(c => c.id === id)
}