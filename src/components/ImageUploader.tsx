import React, { useRef } from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';

export const ImageUploader: React.FC = () => {
  const { image, setImage } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({
        file,
        fileName: file.name,
        imageUrl,
        width: img.width,
        height: img.height,
      });
    };
    img.src = imageUrl;
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>上传图片</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
          />
          <Button onClick={handleButtonClick} className="w-full md:w-auto">
            <Plus className="mr-2 h-4 w-4" /> 选择图片
          </Button>
          {image.fileName && (
            <p className="text-sm text-gray-500">{image.fileName}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
