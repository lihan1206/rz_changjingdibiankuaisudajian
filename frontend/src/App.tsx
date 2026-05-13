import React, { useState } from 'react';
import { ConfigProvider, Layout, notification, Modal, List, message, Button, Input } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Toolbar from './components/Editor/Toolbar';
import Sidebar from './components/Editor/Sidebar';
import Canvas from './components/Editor/Canvas';
import Login from './components/Login';
import type { IScene, ITile, IObject, ToolType, IUser } from './types';
import { sceneApi } from './api/scene';

const { Content, Sider } = Layout;

const App: React.FC = () => {
  const [user, setUser] = useState<IUser | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [scene, setScene] = useState<IScene>({
    name: '场景地编快速搭建与智能编辑平台 - 默认场景',
    width: 25,
    height: 25,
    layers: [{ name: 'ground', tiles: [] }],
    objects: []
  });
  
  const [currentTool, setCurrentTool] = useState<ToolType>('paint');
  const [selectedTileType, setSelectedTileType] = useState<string>('ground');
  const [selectedObjectId, setSelectedObjectId] = useState<string>('tree_01');
  const [currentHeight, setCurrentHeight] = useState<number>(0);
  const [isLoadModalVisible, setIsLoadModalVisible] = useState(false);
  const [savedScenes, setSavedScenes] = useState<IScene[]>([]);

  // Hotkeys
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scene]);

  // Intelligent Editing Logic: Road Auto-connect
  const checkRoadConnection = (x: number, y: number, tiles: ITile[]) => {
    // Simple logic for road connection
    const neighbors = [
      { x: x - 1, y }, { x: x + 1, y }, { x, y: y - 1 }, { x, y: y + 1 }
    ];
    return neighbors.some(n => tiles.find(t => t.x === n.x && t.y === n.y && t.type === 'road'));
  };

  // Intelligent Editing Logic: Logic Detection (Doors must connect to walls)
  const validatePlacement = (x: number, y: number, type: string, tiles: ITile[]) => {
    if (type === 'door_01') {
      const isOnWall = tiles.some(t => t.x === x && t.y === y && t.type === 'wall');
      if (!isOnWall) {
        notification.warning({
          message: '逻辑错误',
          description: '门必须放置在墙体之上。'
        });
        return false;
      }
    }
    return true;
  };

  const handleTileAction = (x: number, y: number) => {
    const newTiles = [...scene.layers[0].tiles];
    const tileIndex = newTiles.findIndex(t => t.x === x && t.y === y);

    if (currentTool === 'paint') {
      const newTile: ITile = { 
        x, 
        y, 
        tileId: `${selectedTileType}_${Date.now()}`, 
        type: selectedTileType as any,
        height: currentHeight 
      };
      
      if (tileIndex >= 0) {
        // Only update if different to avoid unnecessary state changes during drag
        if (newTiles[tileIndex].type === newTile.type && newTiles[tileIndex].height === newTile.height) return;
        newTiles[tileIndex] = newTile;
      } else {
        newTiles.push(newTile);
      }

      if (selectedTileType === 'road') {
        if (checkRoadConnection(x, y, newTiles)) {
          message.success('已自动连接相邻道路');
        }
      }

      setScene({ ...scene, layers: [{ ...scene.layers[0], tiles: newTiles }] });
    } else if (currentTool === 'erase') {
      if (tileIndex >= 0) {
        newTiles.splice(tileIndex, 1);
        setScene({ ...scene, layers: [{ ...scene.layers[0], tiles: newTiles }] });
      }
    } else if (currentTool === 'object') {
      if (validatePlacement(x, y, selectedObjectId, newTiles)) {
        // Remove existing object at same position
        const newObjects = scene.objects.filter(obj => obj.x !== x || obj.y !== y);
        const newObj: IObject = {
          id: `${selectedObjectId}_${Date.now()}`,
          name: selectedObjectId === 'tree_01' ? '大松树' : '建筑',
          type: selectedObjectId,
          x,
          y,
          rotation: 0,
          scale: 1 + (Math.random() * 0.4 - 0.2) // Randomized scale for natural look
        };
        setScene({ ...scene, objects: [...newObjects, newObj] });
      }
    }
  };

  const handleSave = async () => {
    try {
      if (scene._id) {
        await sceneApi.update(scene._id, scene);
      } else {
        const res = await sceneApi.create(scene);
        setScene({ ...scene, _id: res.data._id });
      }
      notification.success({
        message: '保存成功',
        description: `场景 "${scene.name}" 已成功保存到数据库。`
      });
    } catch (error) {
      notification.error({
        message: '保存失败',
        description: '无法连接到服务器，请检查后端状态。'
      });
    }
  };

  const handleLoad = async () => {
    try {
      const res = await sceneApi.getAll();
      setSavedScenes(res.data);
      setIsLoadModalVisible(true);
    } catch (error) {
      notification.error({
        message: '加载失败',
        description: '无法获取保存的场景列表。'
      });
    }
  };

  const loadScene = (savedScene: IScene) => {
    setScene(savedScene);
    setIsLoadModalVisible(false);
    message.success(`已加载场景: ${savedScene.name}`);
  };

  const handleDeleteScene = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个场景吗？此操作不可撤销。',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await sceneApi.delete(id);
          setSavedScenes(savedScenes.filter(s => s._id !== id));
          message.success('场景已删除');
        } catch (error) {
          message.error('删除失败');
        }
      }
    });
  };

  const handleNew = () => {
    let w = 25;
    let h = 25;
    Modal.confirm({
      title: '新建场景',
      content: (
        <div className="pt-4">
          <p className="mb-4">请输入新场景的尺寸：</p>
          <div className="flex gap-4">
            <Input 
              type="number" 
              addonBefore="宽" 
              defaultValue={25} 
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => w = parseInt(e.target.value) || 25} 
            />
            <Input 
              type="number" 
              addonBefore="高" 
              defaultValue={25} 
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => h = parseInt(e.target.value) || 25} 
            />
          </div>
        </div>
      ),
      onOk: () => {
        setScene({
          name: '新场景',
          width: w,
          height: h,
          layers: [{ name: 'ground', tiles: [] }],
          objects: []
        });
        message.success(`已创建 ${w}x${h} 的新场景`);
      }
    });
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(scene));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${scene.name}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleLoginSuccess = (userData: IUser) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    message.success('已安全退出');
  };

  if (!user) {
    return (
      <ConfigProvider locale={zhCN}>
        <Login onLoginSuccess={handleLoginSuccess} />
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider locale={zhCN} theme={{
      token: {
        colorPrimary: '#2563eb',
        borderRadius: 8,
      },
    }}>
      <Layout className="h-screen bg-gray-100">
        <Toolbar 
          sceneName={scene.name} 
          setSceneName={(name) => setScene({ ...scene, name })}
          onSave={handleSave}
          onLoad={handleLoad}
          onNew={handleNew}
          onExport={handleExport}
          user={user}
          onLogout={handleLogout}
        />
        <Layout>
          <Sider width={300} theme="light" className="border-r border-gray-100">
            <Sidebar 
              currentTool={currentTool}
              setCurrentTool={setCurrentTool}
              selectedTileType={selectedTileType}
              setSelectedTileType={setSelectedTileType}
              selectedObjectId={selectedObjectId}
              setSelectedObjectId={setSelectedObjectId}
              currentHeight={currentHeight}
              setCurrentHeight={setCurrentHeight}
            />
          </Sider>
          <Content className="p-6 overflow-hidden flex flex-col">
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-4 relative overflow-hidden">
              <Canvas 
                width={scene.width}
                height={scene.height}
                tiles={scene.layers[0].tiles}
                objects={scene.objects}
                onTileAction={handleTileAction}
                currentTool={currentTool}
              />
            </div>
          </Content>
        </Layout>

        <Modal
          title={<span className="text-lg font-bold">加载历史场景</span>}
          open={isLoadModalVisible}
          onCancel={() => setIsLoadModalVisible(false)}
          footer={null}
          width={700}
          className="custom-modal"
        >
          <List
            dataSource={savedScenes}
            renderItem={(item) => (
              <List.Item 
                className="cursor-pointer hover:bg-blue-50/50 p-4 rounded-xl transition-all group mb-2 border border-transparent hover:border-blue-100"
                onClick={() => loadScene(item)}
                actions={[
                  <Button 
                    type="text" 
                    danger 
                    onClick={(e) => handleDeleteScene(item._id!, e)}
                    className="opacity-0 group-hover:opacity-100 hover:bg-red-50"
                  >
                    删除
                  </Button>
                ]}
              >
                <div className="flex items-center gap-4 w-full">
                  <List.Item.Meta
                    title={<span className="font-bold text-gray-800">{item.name}</span>}
                    description={
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="bg-gray-100 px-2 py-0.5 rounded">尺寸: {item.width} x {item.height}</span>
                          <span className="bg-gray-100 px-2 py-0.5 rounded">元素: {item.layers[0]?.tiles.length || 0} 瓦片</span>
                        </div>
                        <div className="text-[10px] text-gray-400">
                          最后更新: {new Date(item.updatedAt!).toLocaleString('zh-CN')}
                        </div>
                      </div>
                    }
                  />
                </div>
              </List.Item>
            )}
            locale={{ emptyText: <div className="py-12 text-center text-gray-400">暂无已保存的场景案例</div> }}
          />
        </Modal>
      </Layout>
    </ConfigProvider>
  );
};

export default App;
