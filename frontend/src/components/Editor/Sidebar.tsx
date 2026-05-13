import React from 'react';
import { Card, Tabs, Button, Space, Typography, Divider, Slider } from 'antd';
import { 
  MousePointer2, 
  Paintbrush, 
  Eraser, 
  Box
} from 'lucide-react';
import type { ToolType } from '../../types';

const { Text, Title } = Typography;

interface SidebarProps {
  currentTool: ToolType;
  setCurrentTool: (tool: ToolType) => void;
  selectedTileType: string;
  setSelectedTileType: (type: string) => void;
  selectedObjectId: string;
  setSelectedObjectId: (id: string) => void;
  currentHeight: number;
  setCurrentHeight: (h: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  currentTool,
  setCurrentTool,
  selectedTileType,
  setSelectedTileType,
  selectedObjectId,
  setSelectedObjectId,
  currentHeight,
  setCurrentHeight
}) => {
  const tools = [
    { id: 'select', icon: <MousePointer2 size={18} />, label: '选择' },
    { id: 'paint', icon: <Paintbrush size={18} />, label: '绘制' },
    { id: 'erase', icon: <Eraser size={18} />, label: '擦除' },
    { id: 'object', icon: <Box size={18} />, label: '放置物体' },
  ];

  const tileTypes = [
    { id: 'ground', label: '草地', color: '#d1fae5', image: 'https://images.unsplash.com/photo-1533460004989-cef01064af7c?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'wall', label: '石墙', color: '#9ca3af', image: 'https://images.unsplash.com/photo-1517330357046-3ab5a5dd42b1?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'obstacle', label: '岩石地形', color: '#f87171', image: 'https://images.unsplash.com/photo-1518107612744-83e843c293c3?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'road', label: '石砖路', color: '#fbbf24', image: 'https://images.unsplash.com/photo-1508138221679-760a23a2285b?auto=format&fit=crop&q=80&w=200&h=200' },
  ];

  const objectLibrary = [
    { id: 'tree_01', name: '古老松树', image: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'rock_01', name: '苔藓巨石', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'house_01', name: '双层石砖屋', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=200&h=200' },
    { id: 'door_01', name: '复古木门', image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=200&h=200' },
  ];

  return (
    <Card className="w-80 h-full shadow-lg border-none flex flex-col bg-white" bodyStyle={{ padding: '0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="p-4 border-b border-gray-100 bg-gray-50/50">
        <Title level={5} className="m-0 text-blue-600">
          场景编辑面板
        </Title>
      </div>
      
      <div className="p-4 flex-1 overflow-auto">
        <div className="grid grid-cols-2 gap-2 mb-6">
          {tools.map(tool => (
            <Button
              key={tool.id}
              type={currentTool === tool.id ? 'primary' : 'default'}
              icon={tool.icon}
              onClick={() => setCurrentTool(tool.id as ToolType)}
              className={`flex items-center justify-center h-12 rounded-xl transition-all ${
                currentTool === tool.id ? 'shadow-md scale-105' : 'hover:bg-blue-50'
              }`}
            >
              {tool.label}
            </Button>
          ))}
        </div>

        <Divider className="my-6">
          <Text type="secondary" className="text-xs uppercase tracking-wider">地形参数</Text>
        </Divider>

        <div className="mb-8 px-2">
          <div className="flex justify-between items-center mb-4">
            <Text strong className="flex items-center">
              地表起伏度
            </Text>
            <Text type="secondary" className="text-xs font-mono bg-amber-50 text-amber-700 px-2 py-0.5 rounded">{currentHeight.toFixed(1)}</Text>
          </div>
          <Slider
            min={0}
            max={1}
            step={0.1}
            value={currentHeight}
            onChange={setCurrentHeight}
            marks={{ 0: '平原', 0.5: '丘陵', 1: '高地' }}
            tooltip={{ open: false }}
          />
        </div>

        <Tabs 
          defaultActiveKey="tiles" 
          className="custom-tabs"
          items={[
            {
              key: 'tiles',
              label: <span className="px-2">材质瓦片</span>,
              children: (
                <div className="grid grid-cols-2 gap-3 pt-3">
                  {tileTypes.map(type => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedTileType(type.id)}
                      className={`group relative flex flex-col gap-2 p-2 rounded-xl cursor-pointer transition-all border-2 ${
                        selectedTileType === type.id 
                          ? 'bg-blue-50 border-blue-500 shadow-sm' 
                          : 'bg-white border-gray-100 hover:border-blue-200'
                      }`}
                    >
                      <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative">
                        <img src={type.image} alt={type.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full border border-white" style={{ backgroundColor: type.color }} />
                      </div>
                      <Text className={`text-xs text-center font-medium ${selectedTileType === type.id ? 'text-blue-600' : 'text-gray-600'}`}>
                        {type.label}
                      </Text>
                    </div>
                  ))}
                </div>
              )
            },
            {
              key: 'objects',
              label: <span className="px-2">三维资产</span>,
              children: (
                <div className="grid grid-cols-2 gap-3 pt-3">
                  {objectLibrary.map(obj => (
                    <div
                      key={obj.id}
                      onClick={() => setSelectedObjectId(obj.id)}
                      className={`group relative flex flex-col gap-2 p-2 rounded-xl cursor-pointer transition-all border-2 ${
                        selectedObjectId === obj.id 
                          ? 'bg-blue-50 border-blue-500 shadow-sm' 
                          : 'bg-white border-gray-100 hover:border-blue-200'
                      }`}
                    >
                      <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                        <img src={obj.image} alt={obj.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <Text className={`text-xs text-center font-medium ${selectedObjectId === obj.id ? 'text-blue-600' : 'text-gray-600'}`}>
                        {obj.name}
                      </Text>
                    </div>
                  ))}
                </div>
              )
            }
          ]} 
        />
      </div>

      <div className="p-4 bg-blue-50/50 border-t border-blue-100">
        <Title level={5} className="mb-3 text-sm text-blue-800">
          智能辅助状态
        </Title>
        <Space direction="vertical" className="w-full" size="small">
          <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-blue-100">
            <Text className="text-xs">路网拓扑优化</Text>
            <span className="flex items-center gap-1 text-[10px] text-green-600 font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Active
            </span>
          </div>
          <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-blue-100">
            <Text className="text-xs">逻辑冲突检测</Text>
            <span className="flex items-center gap-1 text-[10px] text-green-600 font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Running
            </span>
          </div>
        </Space>
      </div>
    </Card>
  );
};

export default Sidebar;
