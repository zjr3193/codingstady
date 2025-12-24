import React from 'react';
import { Layout } from './components/Layout';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { SubtitleSettings } from './components/SubtitleSettings';
import { SubtitleContent } from './components/SubtitleContent';
import { PreviewCard } from './components/PreviewCard';
import { ActionButtons } from './components/ActionButtons';

function App() {
  return (
    <Layout>
      <Header />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <ImageUploader />
          <SubtitleSettings />
          <SubtitleContent />
          <ActionButtons />
        </div>
        <div className="lg:col-span-7">
          <div className="sticky top-8">
            <PreviewCard />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
