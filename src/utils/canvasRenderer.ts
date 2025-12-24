import { SubtitleSettings } from '../types';

export const renderCanvas = (
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  lines: string[],
  settings: SubtitleSettings
) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = image;
  // Ensure canvas dimensions match the image
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Draw original image
  ctx.drawImage(image, 0, 0, width, height);

  if (lines.length === 0) return;

  const {
    stripHeight,
    lineGap,
    safeMarginBottom,
    bgColor,
    bgOpacity,
    fontSize,
    fontColor,
    strokeColor,
    fontFamily,
    fontWeight,
    textAlign,
    fitMode,
  } = settings;

  // Start from the bottom-most strip
  // The bottom of the last strip is at: height - safeMarginBottom
  // So the top of the last strip is: height - safeMarginBottom - stripHeight
  let currentY = height - safeMarginBottom - stripHeight;

  // Iterate backwards to stack upwards (last line is at the bottom)
  for (let i = lines.length - 1; i >= 0; i--) {
    const text = lines[i];
    
    // Skip empty lines if needed, but PRD implies empty lines might be kept or skipped. 
    // If text is empty, we might still draw the strip or skip it.
    // Let's assume we skip empty lines visually or draw empty strip?
    // PRD says: "保留空行（渲染为空背景条或跳过可配置，默认跳过）"
    // We will assume lines passed here are already filtered or we handle empty strings as empty strips.
    // If text is empty string, let's just skip drawing text but draw strip? 
    // Or if "默认跳过", user might have filtered them before calling render.
    // Let's draw the strip even if text is empty if it's in the array.
    
    // 1. Draw Background Strip
    ctx.save();
    ctx.globalAlpha = bgOpacity;
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, currentY, width, stripHeight);
    ctx.restore();

    if (text.trim()) {
      // 2. Draw Text
      ctx.save();
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.textAlign = textAlign;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = fontColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(2, fontSize * 0.08); // Dynamic line width based on font size
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;

      const textY = currentY + stripHeight / 2;
      let textX = width / 2; // default center

      if (textAlign === 'left') {
        textX = 32; // padding left
      } else if (textAlign === 'right') {
        textX = width - 32; // padding right
      }

      // Handle text fitting
      const maxTextWidth = width - 64; // 32px horizontal padding total
      const textMetrics = ctx.measureText(text);
      const textWidth = textMetrics.width;
      
      let scale = 1;
      if (fitMode === 'autoScale' && textWidth > maxTextWidth) {
         scale = maxTextWidth / textWidth;
      }

      ctx.translate(textX, textY);
      ctx.scale(scale, scale);
      
      // Since we translated to textX, textY, we draw at 0,0
      // But we need to handle alignment. 
      // textAlign is set on context, so strokeText(text, 0, 0) works relative to alignment point.
      ctx.strokeText(text, 0, 0);
      ctx.fillText(text, 0, 0);

      ctx.restore();
    }

    // Move up for the next line
    currentY -= (stripHeight + lineGap);
  }
};
