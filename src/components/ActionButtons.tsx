import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { renderCanvas } from '../utils/canvasRenderer';
import { Button } from './ui/button';

export const ActionButtons: React.FC = () => {
  const { image, settings, subtitleContent } = useStore();
  const [success, setSuccess] = useState(false);

  const handleGenerate = () => {
    if (!image.imageUrl) return;
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleSave = () => {
    if (!image.imageUrl) return;
    
    const canvas = document.createElement('canvas');
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = image.imageUrl;
    
    img.onload = () => {
        const lines = subtitleContent.split('\n').filter(line => line.trim() !== '');
        renderCanvas(canvas, img, lines, settings);
        
        const link = document.createElement('a');
        link.download = `subtitle-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };
  };

  return (
    <div className="mt-6 flex space-x-4">
      <Button 
        onClick={handleGenerate} 
        disabled={!image.imageUrl}
        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
      >
        生成字幕图片
      </Button>
      <Button 
        variant="secondary" 
        onClick={handleSave}
        disabled={!image.imageUrl}
        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800"
      >
        保存图片
      </Button>
      
      {success && (
        <div className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-3 rounded shadow-lg animate-in fade-in slide-in-from-bottom-4 z-50">
          图片生成成功!
        </div>
      )}
    </div>
  );
};
