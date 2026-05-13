import mongoose, { Schema, Document } from 'mongoose';

export interface ITile {
  x: number;
  y: number;
  tileId: string;
  type: 'ground' | 'wall' | 'obstacle' | 'road';
  texture?: string;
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

export interface IScene extends Document {
  name: string;
  width: number;
  height: number;
  layers: {
    name: string;
    tiles: ITile[];
  }[];
  objects: IObject[];
  createdAt: Date;
  updatedAt: Date;
}

const TileSchema = new Schema({
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  tileId: { type: String, required: true },
  type: { type: String, enum: ['ground', 'wall', 'obstacle', 'road'], required: true },
  texture: { type: String },
  height: { type: Number, default: 0 }
});

const ObjectSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  texture: { type: String },
  rotation: { type: Number, default: 0 },
  scale: { type: Number, default: 1 }
});

const SceneSchema = new Schema({
  name: { type: String, required: true },
  width: { type: Number, required: true, default: 50 },
  height: { type: Number, required: true, default: 50 },
  layers: [{
    name: { type: String, required: true },
    tiles: [TileSchema]
  }],
  objects: [ObjectSchema]
}, { timestamps: true });

export default mongoose.model<IScene>('Scene', SceneSchema);
