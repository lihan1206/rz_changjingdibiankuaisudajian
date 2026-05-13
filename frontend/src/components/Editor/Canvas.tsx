import React, { useRef, useEffect, useState } from 'react';
import type { ITile, IObject, ToolType } from '../../types';

interface CanvasProps {
  width: number;
  height: number;
  tiles: ITile[];
  objects: IObject[];
  onTileAction: (x: number, y: number) => void;
  currentTool: ToolType;
  gridSize?: number;
}

const Canvas: React.FC<CanvasProps> = ({
  width,
  height,
  tiles,
  objects,
  onTileAction,
  currentTool,
  gridSize = 32
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isPainting, setIsPainting] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const imageCache = useRef<Map<string, HTMLImageElement>>(new Map());

  const assetImages: Record<string, string> = {
    'ground': 'https://images.unsplash.com/photo-1533460004989-cef01064af7c?auto=format&fit=crop&q=60&w=100&h=100',
    'wall': 'https://images.unsplash.com/photo-1517330357046-3ab5a5dd42b1?auto=format&fit=crop&q=60&w=100&h=100',
    'obstacle': 'https://images.unsplash.com/photo-1518107612744-83e843c293c3?auto=format&fit=crop&q=60&w=100&h=100',
    'road': 'https://images.unsplash.com/photo-1508138221679-760a23a2285b?auto=format&fit=crop&q=60&w=100&h=100',
    'tree_01': 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&q=60&w=100&h=100',
    'rock_01': 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=60&w=100&h=100',
    'house_01': 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=60&w=100&h=100',
    'door_01': 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=60&w=100&h=100',
  };

  useEffect(() => {
    // Preload images
    Object.entries(assetImages).forEach(([id, url]) => {
      if (!imageCache.current.has(id)) {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          imageCache.current.set(id, img);
          draw();
        };
      }
    });
  }, []);

  useEffect(() => {
    draw();
  }, [width, height, tiles, objects, scale, offset]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to fill container
    const parent = canvas.parentElement;
    if (parent) {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(scale, scale);

    // Draw grid
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(229, 231, 235, 0.5)';
    ctx.lineWidth = 0.5 / scale;

    for (let x = 0; x <= width; x++) {
      ctx.moveTo(x * gridSize, 0);
      ctx.lineTo(x * gridSize, height * gridSize);
    }
    for (let y = 0; y <= height; y++) {
      ctx.moveTo(0, y * gridSize);
      ctx.lineTo(width * gridSize, y * gridSize);
    }
    ctx.stroke();

    // Draw tiles
    tiles.forEach(tile => {
      ctx.save();
      const img = imageCache.current.get(tile.type);
      
      const h = tile.height || 0;
      if (h > 0) {
        ctx.shadowBlur = h * 10;
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowOffsetY = h * 5;
      }

      if (img) {
        ctx.drawImage(img, tile.x * gridSize, tile.y * gridSize, gridSize, gridSize);
      } else {
        ctx.fillStyle = getTileColor(tile.type);
        ctx.fillRect(tile.x * gridSize + 1, tile.y * gridSize + 1, gridSize - 2, gridSize - 2);
      }
      
      if (h > 0.5) {
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fillRect(tile.x * gridSize, tile.y * gridSize, gridSize, 4);
      }

      if (tile.type === 'wall') {
        ctx.strokeStyle = 'rgba(75, 85, 99, 0.5)';
        ctx.lineWidth = 1 / scale;
        ctx.strokeRect(tile.x * gridSize, tile.y * gridSize, gridSize, gridSize);
      }
      ctx.restore();
    });

    // Draw objects
    objects.forEach(obj => {
      ctx.save();
      ctx.translate(obj.x * gridSize + gridSize / 2, obj.y * gridSize + gridSize / 2);
      ctx.rotate((obj.rotation * Math.PI) / 180);
      ctx.scale(obj.scale, obj.scale);
      
      const img = imageCache.current.get(obj.type);
      if (img) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0,0,0,0.4)';
        ctx.drawImage(img, -gridSize / 2, -gridSize / 2, gridSize, gridSize);
      } else {
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(0,0,0,0.15)';
        ctx.fillStyle = getObjectColor(obj.type);
        ctx.beginPath();
        ctx.roundRect(-gridSize / 3, -gridSize / 3, (gridSize / 3) * 2, (gridSize / 3) * 2, 4);
        ctx.fill();
      }
      
      ctx.restore();
    });

    ctx.restore();
  };

  const getObjectColor = (type: string) => {
    switch (type) {
      case 'tree_01': return '#059669';
      case 'rock_01': return '#6b7280';
      case 'house_01': return '#7c3aed';
      case 'door_01': return '#b45309';
      default: return '#10b981';
    }
  };

  const getTileColor = (type: string) => {
    switch (type) {
      case 'ground': return '#d1fae5';
      case 'wall': return '#9ca3af';
      case 'obstacle': return '#f87171';
      case 'road': return '#fbbf24';
      default: return '#f3f4f6';
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1) {
      setIsDragging(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    } else if (e.button === 0) {
      if (currentTool === 'select') {
        setIsDragging(true);
        setLastMousePos({ x: e.clientX, y: e.clientY });
      } else {
        setIsPainting(true);
        handleCanvasClick(e);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - lastMousePos.x;
      const dy = e.clientY - lastMousePos.y;
      setOffset(prev => ({ x: prev.x + dx, y: prev.y + dy }));
      setLastMousePos({ x: e.clientX, y: e.clientY });
    } else if (isPainting) {
      handleCanvasClick(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsPainting(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.1, Math.min(5, scale * delta));
    setScale(newScale);
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left - offset.x) / (scale * gridSize);
    const y = (e.clientY - rect.top - offset.y) / (scale * gridSize);

    if (x >= 0 && x < width && y >= 0 && y < height) {
      onTileAction(Math.floor(x), Math.floor(y));
    }
  };

  return (
    <div className="w-full h-full overflow-hidden bg-gray-50 rounded-lg shadow-inner relative">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="cursor-crosshair block"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onContextMenu={(e) => e.preventDefault()}
      />
      <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs text-gray-500 shadow-sm border border-gray-100">
        缩放: {Math.round(scale * 100)}% | 中键拖拽平移 | 滚轮缩放
      </div>
    </div>
  );
};

export default Canvas;
