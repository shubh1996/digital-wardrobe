/**
 * Background Removal Utilities
 *
 * Two methods available:
 * 1. Client-side with @imgly/background-removal (free, uses WASM)
 * 2. Server-side with Remove.bg API (paid, but faster and better quality)
 */

/**
 * Remove background from an image file
 *
 * @param file - The image file to process
 * @param method - 'client' (free, slower) or 'server' (paid API, faster)
 * @returns Promise<Blob> - The processed image as a blob
 */
export async function removeBackground(
    file: File,
    method: 'client' | 'server' = 'client'
): Promise<Blob> {
    if (method === 'server') {
        return removeBackgroundServer(file);
    } else {
        return removeBackgroundClient(file);
    }
}

/**
 * Server-side background removal using API
 */
async function removeBackgroundServer(file: File): Promise<Blob> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch('/api/remove-background', {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to remove background');
    }

    const data = await response.json();

    // Convert base64 to blob
    const base64Data = data.image.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: 'image/png' });
}

/**
 * Client-side background removal
 * Uses @imgly/background-removal library (WASM-based, free)
 *
 * This is now installed and ready to use!
 */
async function removeBackgroundClient(file: File): Promise<Blob> {
    try {
        // Dynamic import to avoid SSR issues
        const { removeBackground: removeBg } = await import('@imgly/background-removal');

        // Process the image with default settings (uses unpkg.com CDN automatically)
        const blob = await removeBg(file, {
            // Progress callback (optional - can be used for progress bar)
            progress: (key, current, total) => {
                console.log(`Background removal: ${key} - ${Math.round((current / total) * 100)}%`);
            },
        });

        // Post-process to crop to clothing only (removes excess transparent areas)
        return await cropToContent(blob);
    } catch (error: any) {
        console.error('Background removal error:', error);
        throw new Error(`Failed to remove background: ${error.message}`);
    }
}

/**
 * Remove skin tones (faces, hands, body parts) from the image
 * This helps isolate just the clothing by making skin-colored areas transparent
 */
async function removeSkinTones(blob: Blob): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            reject(new Error('Canvas not supported'));
            return;
        }

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Process each pixel
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const alpha = data[i + 3];

                // Skip already transparent pixels
                if (alpha < 10) continue;

                // Detect skin tones using multiple methods
                const isSkin = detectSkinTone(r, g, b);

                if (isSkin) {
                    // Make skin pixels transparent
                    data[i + 3] = 0;
                }
            }

            ctx.putImageData(imageData, 0, 0);

            canvas.toBlob((processedBlob) => {
                if (processedBlob) {
                    resolve(processedBlob);
                } else {
                    reject(new Error('Failed to process skin removal'));
                }
            }, 'image/png');
        };

        img.onerror = () => reject(new Error('Failed to load image for skin removal'));
        img.src = URL.createObjectURL(blob);
    });
}

/**
 * Detect if a pixel color is likely skin tone
 */
function detectSkinTone(r: number, g: number, b: number): boolean {
    // Method 1: RGB range for skin tones
    const rgbSkin = (
        r > 95 && g > 40 && b > 20 &&
        r > g && r > b &&
        Math.abs(r - g) > 15 &&
        Math.max(r, g, b) - Math.min(r, g, b) > 15
    );

    // Method 2: HSV-based detection
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;

    let h = 0;
    if (diff !== 0) {
        if (max === r) {
            h = 60 * (((g - b) / diff) % 6);
        } else if (max === g) {
            h = 60 * (((b - r) / diff) + 2);
        } else {
            h = 60 * (((r - g) / diff) + 4);
        }
    }
    if (h < 0) h += 360;

    const s = max === 0 ? 0 : (diff / max) * 100;
    const v = (max / 255) * 100;

    // Skin tone typically: H: 0-50, S: 20-60, V: 40-95
    const hsvSkin = (h >= 0 && h <= 50) && (s >= 20 && s <= 70) && (v >= 35 && v <= 95);

    // Method 3: YCrCb color space (very accurate for skin detection)
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    const cr = (r - y) * 0.713 + 128;
    const cb = (b - y) * 0.564 + 128;

    const ycrcbSkin = (cr >= 133 && cr <= 173) && (cb >= 77 && cb <= 127);

    // Return true if any method detects skin
    return rgbSkin || hsvSkin || ycrcbSkin;
}

/**
 * Crop image to only show the main content area (removes excess transparent areas)
 * This helps isolate just the clothing item by removing surrounding transparent space
 */
async function cropToContent(blob: Blob): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            reject(new Error('Canvas not supported'));
            return;
        }

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Find the bounding box of non-transparent pixels
            let minX = canvas.width;
            let minY = canvas.height;
            let maxX = 0;
            let maxY = 0;

            for (let y = 0; y < canvas.height; y++) {
                for (let x = 0; x < canvas.width; x++) {
                    const alpha = data[(y * canvas.width + x) * 4 + 3];
                    if (alpha > 10) { // Not fully transparent
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }

            // Add some padding
            const padding = 20;
            minX = Math.max(0, minX - padding);
            minY = Math.max(0, minY - padding);
            maxX = Math.min(canvas.width, maxX + padding);
            maxY = Math.min(canvas.height, maxY + padding);

            // Create cropped canvas
            const croppedWidth = maxX - minX;
            const croppedHeight = maxY - minY;
            canvas.width = croppedWidth;
            canvas.height = croppedHeight;

            // Redraw only the cropped area
            ctx.drawImage(img, minX, minY, croppedWidth, croppedHeight, 0, 0, croppedWidth, croppedHeight);

            canvas.toBlob((croppedBlob) => {
                if (croppedBlob) {
                    resolve(croppedBlob);
                } else {
                    reject(new Error('Failed to create cropped blob'));
                }
            }, 'image/png');
        };

        img.onerror = () => reject(new Error('Failed to load processed image'));
        img.src = URL.createObjectURL(blob);
    });
}

/**
 * Convert image to transparent PNG with white/neutral background removed
 * Simple algorithm - works for clean product photos
 */
export async function simpleBackgroundRemoval(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            reject(new Error('Canvas not supported'));
            return;
        }

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            // Draw original image
            ctx.drawImage(img, 0, 0);

            // Get image data
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Remove white/light backgrounds
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                // If pixel is close to white, make it transparent
                if (r > 200 && g > 200 && b > 200) {
                    data[i + 3] = 0; // Set alpha to 0 (transparent)
                }
            }

            ctx.putImageData(imageData, 0, 0);

            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Failed to create blob'));
                }
            }, 'image/png');
        };

        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = URL.createObjectURL(file);
    });
}

/**
 * Resize image to standard size for consistent display
 */
export async function resizeImage(
    file: File,
    maxWidth: number = 800,
    maxHeight: number = 800
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            reject(new Error('Canvas not supported'));
            return;
        }

        img.onload = () => {
            let { width, height } = img;

            // Calculate new dimensions
            if (width > maxWidth || height > maxHeight) {
                const ratio = Math.min(maxWidth / width, maxHeight / height);
                width *= ratio;
                height *= ratio;
            }

            canvas.width = width;
            canvas.height = height;

            // Draw resized image
            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Failed to create blob'));
                }
            }, 'image/png');
        };

        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = URL.createObjectURL(file);
    });
}

/**
 * Upload processed image to Supabase Storage
 */
export async function uploadToSupabase(blob: Blob, fileName: string): Promise<string> {
    const { supabase } = await import('@/lib/supabase');

    // Convert blob to file
    const file = new File([blob], fileName, { type: 'image/png' });

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
        .from('wardrobe-images')
        .upload(`${Date.now()}-${fileName}`, file, {
            cacheControl: '3600',
            upsert: false,
        });

    if (error) {
        throw new Error(`Upload failed: ${error.message}`);
    }

    // Get public URL
    const { data: urlData } = supabase.storage
        .from('wardrobe-images')
        .getPublicUrl(data.path);

    return urlData.publicUrl;
}
