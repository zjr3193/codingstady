import React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';

export const SubtitleSettings: React.FC = () => {
  const { settings, updateSettings } = useStore();

  const handleChange = (key: keyof typeof settings, value: any) => {
    updateSettings({ [key]: value });
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>字幕设置</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>字幕高度</Label>
            <div className="relative">
              <Input
                type="number"
                value={settings.stripHeight}
                onChange={(e) => handleChange('stripHeight', Number(e.target.value))}
              />
              <span className="absolute right-3 top-2.5 text-sm text-gray-500">px</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label>字体大小</Label>
            <div className="relative">
              <Input
                type="number"
                value={settings.fontSize}
                onChange={(e) => handleChange('fontSize', Number(e.target.value))}
              />
              <span className="absolute right-3 top-2.5 text-sm text-gray-500">px</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>字体颜色</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-full h-10 rounded border border-gray-300 overflow-hidden cursor-pointer relative"
                style={{ backgroundColor: settings.fontColor }}
              >
                <input 
                  type="color" 
                  className="opacity-0 w-full h-full cursor-pointer absolute top-0 left-0"
                  value={settings.fontColor}
                  onChange={(e) => handleChange('fontColor', e.target.value)}
                />
              </div>
              <span className="text-sm text-gray-500 font-mono">{settings.fontColor}</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>轮廓颜色</Label>
            <div className="flex items-center space-x-2">
              <div 
                className="w-full h-10 rounded border border-gray-300 overflow-hidden cursor-pointer relative"
                style={{ backgroundColor: settings.strokeColor }}
              >
                <input 
                  type="color" 
                  className="opacity-0 w-full h-full cursor-pointer absolute top-0 left-0"
                  value={settings.strokeColor}
                  onChange={(e) => handleChange('strokeColor', e.target.value)}
                />
              </div>
              <span className="text-sm text-gray-500 font-mono">{settings.strokeColor}</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>字体样式</Label>
            <select
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              value={settings.fontFamily}
              onChange={(e) => handleChange('fontFamily', e.target.value)}
            >
              <option value="Microsoft YaHei">微软雅黑</option>
              <option value="SimHei">黑体</option>
              <option value="SimSun">宋体</option>
              <option value="KaiTi">楷体</option>
              <option value="Arial">Arial</option>
              <option value="sans-serif">系统黑体</option>
              <option value="serif">系统宋体</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>字体粗细</Label>
            <select
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              value={settings.fontWeight}
              onChange={(e) => handleChange('fontWeight', e.target.value)}
            >
              <option value="normal">正常</option>
              <option value="bold">加粗</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>轮廓间距</Label>
            <div className="relative">
              <Input
                type="number"
                value={settings.lineGap}
                onChange={(e) => handleChange('lineGap', Number(e.target.value))}
              />
              <span className="absolute right-3 top-2.5 text-sm text-gray-500">px</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
