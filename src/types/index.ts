export interface SubtitleSettings {
  stripHeight: number;
  fontSize: number;
  fontColor: string;
  strokeColor: string;
  fontFamily: string;
  fontWeight: 'normal' | 'bold';
  textAlign: 'center' | 'left' | 'right';
  lineGap: number;
  bgColor: string;
  bgOpacity: number;
  safeMarginBottom: number;
  fitMode: 'autoScale' | 'wrap';
}

export interface ImageState {
  file: File | null;
  fileName: string;
  imageUrl: string | null;
  width: number;
  height: number;
}
