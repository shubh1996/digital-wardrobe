"use client";

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';

export default function TestUploadPage() {
    const [processedImage, setProcessedImage] = useState<string | null>(null);
    const [showUpload, setShowUpload] = useState(true);

    const handleImageProcessed = (blob: Blob, previewUrl: string) => {
        console.log('Image processed!', blob);
        setProcessedImage(previewUrl);
        // Here you would typically upload to Supabase
    };

    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 className="text-h1 text-gradient">Test Background Removal</h1>
            <p className="text-sm" style={{ marginBottom: '32px' }}>
                Upload a clothing image to test the AI background removal feature
            </p>

            {showUpload ? (
                <ImageUpload
                    onImageProcessed={handleImageProcessed}
                    onCancel={() => setShowUpload(false)}
                />
            ) : (
                <div style={{ textAlign: 'center' }}>
                    <button
                        className="glass-button"
                        onClick={() => setShowUpload(true)}
                    >
                        Upload Another Image
                    </button>
                </div>
            )}

            {processedImage && (
                <div style={{ marginTop: '40px' }}>
                    <h2>✅ Success! Your image is ready</h2>
                    <p className="text-sm" style={{ marginBottom: '16px' }}>
                        Here's what the processed image looks like:
                    </p>
                    <div style={{
                        padding: '40px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '12px',
                        textAlign: 'center'
                    }}>
                        <img
                            src={processedImage}
                            alt="Processed"
                            style={{
                                maxWidth: '400px',
                                maxHeight: '400px',
                                objectFit: 'contain',
                                background: `
                                    linear-gradient(45deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%),
                                    linear-gradient(-45deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%),
                                    linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.1) 75%),
                                    linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.1) 75%)
                                `,
                                backgroundSize: '20px 20px',
                                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                                borderRadius: '8px',
                                padding: '20px'
                            }}
                        />
                    </div>

                    <div style={{ marginTop: '24px', textAlign: 'center' }}>
                        <button
                            className="glass-button"
                            onClick={() => {
                                setProcessedImage(null);
                                setShowUpload(true);
                            }}
                        >
                            Upload Another Image
                        </button>
                    </div>
                </div>
            )}

            <div style={{
                marginTop: '60px',
                padding: '24px',
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                borderRadius: '12px'
            }}>
                <h3>🎯 How to Test:</h3>
                <ol style={{ marginLeft: '20px', marginTop: '12px' }}>
                    <li>Upload a photo of clothing (with any background)</li>
                    <li>Choose "AI Background Removal" (default)</li>
                    <li>Click "Remove Background"</li>
                    <li>Wait 15-30 seconds for processing</li>
                    <li>See the before/after comparison</li>
                    <li>The final image will have a transparent background!</li>
                </ol>

                <p style={{ marginTop: '16px', fontSize: '0.9rem', opacity: 0.8 }}>
                    💡 <strong>First time?</strong> The AI models (~20MB) will download on first use.
                    After that, it's cached and much faster!
                </p>
            </div>
        </div>
    );
}
