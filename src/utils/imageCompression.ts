export interface CompressedImageResult {
  dataUrl: string;
  sizeKb: number;
}

const MAX_DIMENSION = 1280;
const JPEG_QUALITY = 0.82;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function estimateBase64Kb(dataUrl: string): number {
  const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const bytes = Math.ceil((base64.length * 3) / 4);
  return Math.max(1, Math.round(bytes / 1024));
}

export async function compressImageFile(file: File): Promise<CompressedImageResult> {
  const rawDataUrl = await readFileAsDataUrl(file);

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        let { width, height } = img;
        if (width <= 0 || height <= 0) {
          resolve({ dataUrl: rawDataUrl, sizeKb: estimateBase64Kb(rawDataUrl) });
          return;
        }

        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          const scale = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
          width = Math.max(1, Math.round(width * scale));
          height = Math.max(1, Math.round(height * scale));
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: rawDataUrl, sizeKb: estimateBase64Kb(rawDataUrl) });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);

        // Keep compressed output unless it somehow grew larger than original
        const finalUrl =
          compressedUrl.length < rawDataUrl.length ? compressedUrl : rawDataUrl;
        resolve({
          dataUrl: finalUrl,
          sizeKb: estimateBase64Kb(finalUrl),
        });
      } catch {
        resolve({ dataUrl: rawDataUrl, sizeKb: estimateBase64Kb(rawDataUrl) });
      }
    };
    img.onerror = () => {
      resolve({ dataUrl: rawDataUrl, sizeKb: estimateBase64Kb(rawDataUrl) });
    };
    img.src = rawDataUrl;
  });
}
