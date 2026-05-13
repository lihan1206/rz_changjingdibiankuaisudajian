import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Scene from '../models/Scene';
import User from '../models/User';

dotenv.config();

const seedUsers = [
  { username: 'admin', password: '123456', role: 'admin' }
];

const seedScenes = [
  {
    name: '示例森林场景',
    width: 20,
    height: 20,
    layers: [
      {
        name: 'ground',
        tiles: [
          { x: 0, y: 0, tileId: 'grass_01', type: 'ground' },
          { x: 1, y: 0, tileId: 'grass_01', type: 'ground' },
          { x: 0, y: 1, tileId: 'grass_01', type: 'ground' },
          { x: 1, y: 1, tileId: 'grass_01', type: 'ground' },
        ]
      }
    ],
    objects: [
      { id: 'tree_01', name: '大松树', type: 'tree', x: 5, y: 5, rotation: 0, scale: 1 },
      { id: 'rock_01', name: '花岗岩', type: 'rock', x: 8, y: 3, rotation: 45, scale: 0.8 }
    ]
  },
  {
    name: '中世纪城镇布局',
    width: 30,
    height: 30,
    layers: [
      {
        name: 'ground',
        tiles: [
          { x: 5, y: 5, tileId: 'stone_01', type: 'ground' },
          { x: 6, y: 5, tileId: 'stone_01', type: 'ground' },
        ]
      }
    ],
    objects: [
      { id: 'house_01', name: '民居', type: 'building', x: 10, y: 10, rotation: 0, scale: 1.2 }
    ]
  }
];

const seedDB = async () => {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/scene_editor';
  
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    await Scene.deleteMany({});
    console.log('Cleared existing scenes');
    
    await Scene.insertMany(seedScenes);
    console.log('Seed scenes inserted');

    await User.deleteMany({});
    await User.insertMany(seedUsers);
    console.log('Seed users inserted');
    
    await mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
