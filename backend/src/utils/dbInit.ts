import User from '../models/User';
import Scene from '../models/Scene';

export const initDatabase = async () => {
  try {
    // Check if admin user exists
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Initializing user data...');
      await User.insertMany([
        { username: 'admin', password: '123456', role: '超级管理员' },
        { username: 'designer01', password: '123456', role: '场景设计师' },
        { username: 'editor01', password: '123456', role: '智能编辑员' }
      ]);
      console.log('User data initialized.');
    }

    // Check if any scene exists, if not create sample ones
    const sceneCount = await Scene.countDocuments();
    if (sceneCount === 0) {
      console.log('Initializing scene data...');
      await Scene.insertMany([
        {
          name: '中世纪城镇广场 - 基础布局',
          width: 30,
          height: 30,
          layers: [{
            name: 'ground',
            tiles: [
              { x: 10, y: 10, tileId: 'stone_01', type: 'road', height: 0.1 },
              { x: 11, y: 10, tileId: 'stone_01', type: 'road', height: 0.1 },
              { x: 12, y: 10, tileId: 'stone_01', type: 'road', height: 0.1 }
            ]
          }],
          objects: [
            { id: 'house_01', name: '双层石砖屋', type: 'building', x: 8, y: 8, rotation: 0, scale: 1.2 },
            { id: 'fountain_01', name: '中央喷泉', type: 'object', x: 11, y: 11, rotation: 0, scale: 1.0 }
          ]
        },
        {
          name: '迷雾森林 - 探险关卡',
          width: 40,
          height: 40,
          layers: [{
            name: 'ground',
            tiles: [
              { x: 5, y: 5, tileId: 'grass_01', type: 'ground', height: 0.2 },
              { x: 6, y: 5, tileId: 'grass_01', type: 'ground', height: 0.3 }
            ]
          }],
          objects: [
            { id: 'tree_01', name: '古老松树', type: 'tree', x: 15, y: 15, rotation: 45, scale: 1.5 },
            { id: 'rock_01', name: '苔藓岩石', type: 'rock', x: 18, y: 12, rotation: 0, scale: 0.8 }
          ]
        },
        {
          name: '废弃工业区 - 射击对抗',
          width: 50,
          height: 30,
          layers: [{
            name: 'ground',
            tiles: [
              { x: 20, y: 15, tileId: 'metal_01', type: 'obstacle', height: 0.5 }
            ]
          }],
          objects: [
            { id: 'container_01', name: '工业集装箱', type: 'object', x: 25, y: 15, rotation: 90, scale: 1.0 }
          ]
        }
      ]);
      console.log('Scene data initialized.');
    }
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
};
