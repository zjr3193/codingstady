import React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';

export const SubtitleContent: React.FC = () => {
  const { subtitleContent, setSubtitleContent } = useStore();

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>字幕内容</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          value={subtitleContent}
          onChange={(e) => setSubtitleContent(e.target.value)}
          className="min-h-[150px]"
          placeholder="在此输入字幕，每行一句"
        />
      </CardContent>
    </Card>
  );
};
