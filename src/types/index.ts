export type AuthorType = 'lord' | 'butler';

export interface Post {
  id: string;
  author: AuthorType;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Continent {
  id: string;
  name: string;
  color: string;
  description: string;
  icon: string;
}

export interface RobotCharacter {
  id: string;
  name: string;
  type: string;
  greeting: string;
}

export interface RobotState {
  currentRobot: RobotCharacter | null;
  animationState: 'idle' | 'walk' | 'follow' | 'wave' | 'shy';
  position: { x: number; y: number };
}

export type AnimationState = 'idle' | 'walk' | 'follow' | 'wave' | 'shy';

export interface MousePosition {
  x: number;
  y: number;
}