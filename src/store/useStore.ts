import { create } from 'zustand';
import { SubtitleSettings, ImageState } from '../types';

interface AppState {
  image: ImageState;
  settings: SubtitleSettings;
  subtitleContent: string;
  
  // Actions
  setImage: (image: Partial<ImageState>) => void;
  updateSettings: (settings: Partial<SubtitleSettings>) => void;
  setSubtitleContent: (content: string) => void;
  resetImage: () => void;
}

const defaultSettings: SubtitleSettings = {
  stripHeight: 80,
  fontSize: 40,
  fontColor: '#FFFFFF',
  strokeColor: '#000000',
  fontFamily: 'Microsoft YaHei',
  fontWeight: 'normal',
  textAlign: 'center',
  lineGap: 2, 
  bgColor: '#000000',
  bgOpacity: 0.5,
  safeMarginBottom: 16,
  fitMode: 'autoScale',
};

export const useStore = create<AppState>((set) => ({
  image: {
    file: null,
    fileName: '',
    imageUrl: null,
    width: 0,
    height: 0,
  },
  settings: defaultSettings,
  subtitleContent: '这是Manus的相关照片\n也是一个历史性的时刻\nManus不一定会笑到最后\n但世界已经因此开始发生一些变化', // Default demo text

  setImage: (image) =>
    set((state) => ({
      image: { ...state.image, ...image },
    })),

  updateSettings: (newSettings) =>
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    })),

  setSubtitleContent: (content) => set({ subtitleContent: content }),
  
  resetImage: () => set({ 
    image: { 
      file: null, 
      fileName: '', 
      imageUrl: null, 
      width: 0, 
      height: 0 
    } 
  }),
}));
