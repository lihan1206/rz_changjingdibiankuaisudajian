import React from 'react';
import { Button, Space, Input, Tooltip, Dropdown } from 'antd';
import { 
  Save, 
  FolderOpen, 
  FilePlus, 
  Download, 
  Settings,
  LogOut
} from 'lucide-react';
import type { IUser } from '../../types';

interface ToolbarProps {
  sceneName: string;
  setSceneName: (name: string) => void;
  onSave: () => void;
  onLoad: () => void;
  onNew: () => void;
  onExport: () => void;
  user: IUser | null;
  onLogout: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  sceneName,
  setSceneName,
  onSave,
  onLoad,
  onNew,
  onExport,
  user,
  onLogout
}) => {
  return (
    <div className="bg-white px-6 py-3 border-b border-gray-100 flex items-center justify-between shadow-sm">
      <div className="flex items-center">
        <span className="font-bold text-gray-800 text-lg mr-6">场景地编快速搭建与智能编辑平台</span>
        
        <Input 
          value={sceneName}
          onChange={(e) => setSceneName(e.target.value)}
          placeholder="场景名称"
          className="w-64"
          variant="filled"
        />
      </div>

      <Space size="middle">
        <Tooltip title="创建全新编辑工程">
          <Button icon={<FilePlus size={18} />} onClick={onNew} className="hover:text-blue-500" />
        </Tooltip>
        <Tooltip title="从云端库加载历史工程">
          <Button icon={<FolderOpen size={18} />} onClick={onLoad} className="hover:text-blue-500" />
        </Tooltip>
        <Tooltip title="立即同步至远程数据库 (Ctrl+S)">
          <Button type="primary" icon={<Save size={18} />} onClick={onSave} className="flex items-center gap-2 shadow-md hover:shadow-lg transition-all">
            同步保存
          </Button>
        </Tooltip>
        <div className="w-px h-6 bg-gray-200 mx-2" />
        <Tooltip title="导出为标准 JSON 配置文件">
          <Button icon={<Download size={18} />} onClick={onExport} />
        </Tooltip>
        <Tooltip title="平台系统配置">
          <Button icon={<Settings size={18} />} />
        </Tooltip>
        
        <div className="w-px h-6 bg-gray-200 mx-2" />
        
        <Dropdown menu={{
          items: [
            { key: 'logout', label: '退出登录', icon: <LogOut size={16} />, onClick: onLogout }
          ]
        }}>
          <div className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors border border-gray-100">
            <span className="text-sm font-bold text-blue-600">{user?.username}</span>
          </div>
        </Dropdown>
      </Space>
    </div>
  );
};

export default Toolbar;
