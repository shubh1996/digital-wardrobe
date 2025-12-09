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

        // Process the image with optimized settings
        const blob = await removeBg(file, {
            // Use CDN for model files (faster, no need to host)
            publicPath: 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/dist/resources/',
            // Progress callback (optional - can be used for progress bar)
            progress: (key, current, total) => {
                console.log(`${key}: ${Math.round((current / total) * 100)}%`);
            },
        });

        return blob;
    } catch (error: any) {
        console.error('Background removal error:', error);
        throw new Error(`Failed to remove background: ${error.message}`);
    }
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
