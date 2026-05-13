export interface ITile {
  x: number;
  y: number;
  tileId: string;
  type: 'ground' | 'wall' | 'obstacle' | 'road';
  texture?: string;
  height?: number; // 0-1 range
}

export interface IObject {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  texture?: string;
  rotation: number;
  scale: number;
}

export interface IScene {
  _id?: string;
  name: string;
  width: number;
  height: number;
  layers: {
    name: string;
    tiles: ITile[];
  }[];
  objects: IObject[];
  createdAt?: string;
  updatedAt?: string;
}

export type ToolType = 'select' | 'paint' | 'erase' | 'object';

export interface IUser {
  id: string;
  username: string;
  role: string;
}

