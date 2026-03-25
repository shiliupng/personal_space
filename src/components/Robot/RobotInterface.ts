import { RobotCharacter } from '../../types'

export interface RobotRegistry {
  [key: string]: React.ComponentType<RobotProps>
}

export interface RobotProps {
  onGreet?: (message: string) => void
}

export const robotRegistry: RobotRegistry = {}

export function registerRobot(type: string, component: React.ComponentType<RobotProps>) {
  robotRegistry[type] = component
}

export function getRobot(type: string): React.ComponentType<RobotProps> | undefined {
  return robotRegistry[type]
}

export const defaultRobot: RobotCharacter = {
  id: 'crab',
  name: '蟹蟹',
  type: 'crab',
  greeting: '欢迎来到球长的星球！',
}