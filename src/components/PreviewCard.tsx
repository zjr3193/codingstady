import React, { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import { renderCanvas } from '../utils/canvasRenderer';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export const PreviewCard: React.FC = () => {
  const { image, settings, subtitleContent } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!image.imageUrl || !canvasRef.current) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = image.imageUrl;
    img.onload = () => {
      if (!canvasRef.current) return;
      const lines = subtitleContent.split('\n');
      const linesToRender = lines.filter(line => line.trim() !== '');
      
      renderCanvas(canvasRef.current, img, linesToRender, settings);
    };
  }, [image.imageUrl, settings, subtitleContent]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>预览</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center items-start overflow-auto p-4 bg-gray-50 min-h-[400px]">
        {image.imageUrl ? (
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto shadow-lg border border-gray-200"
            style={{ maxHeight: '600px', objectFit: 'contain' }}
          />
        ) : (
          <div className="flex items-center justify-center h-64 text-gray-400">
            请先上传图片
          </div>
        )}
      </CardContent>
    </Card>
  );
};
