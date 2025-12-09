"use client";

import { useState, useRef } from 'react';
import { removeBackground, simpleBackgroundRemoval, resizeImage } from '@/utils/backgroundRemoval';
import styles from './ImageUpload.module.css';

type ImageUploadProps = {
    onImageProcessed: (blob: Blob, previewUrl: string) => void;
    onCancel?: () => void;
};

export default function ImageUpload({ onImageProcessed, onCancel }: ImageUploadProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [processedUrl, setProcessedUrl] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [method, setMethod] = useState<'simple' | 'advanced'>('advanced'); // Default to AI
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('Please select an image file');
            return;
        }

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setProcessedUrl(null);
        setError('');
    };

    const handleProcessImage = async () => {
        if (!selectedFile) return;

        setProcessing(true);
        setError('');
        setProgress(0);

        try {
            let processedBlob: Blob;

            if (method === 'simple') {
                // Simple white background removal
                setProgress(50);
                processedBlob = await simpleBackgroundRemoval(selectedFile);
                setProgress(100);
            } else {
                // Advanced AI-based removal
                setProgress(10);
                processedBlob = await removeBackground(selectedFile, 'client');
                setProgress(90);
            }

            // Resize to standard size
            processedBlob = await resizeImage(
                new File([processedBlob], 'processed.png'),
                800,
                800
            );
            setProgress(100);

            const url = URL.createObjectURL(processedBlob);
            setProcessedUrl(url);

            // Call parent callback
            onImageProcessed(processedBlob, url);
        } catch (err: any) {
            console.error('Processing error:', err);
            setError(err.message || 'Failed to process image');
        } finally {
            setProcessing(false);
            setProgress(0);
        }
    };

    const handleReset = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setProcessedUrl(null);
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className={styles.container}>
            <h3>Upload Clothing Item</h3>

            {!selectedFile ? (
                <div className={styles.uploadArea}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className={styles.fileInput}
                        id="image-upload"
                    />
                    <label htmlFor="image-upload" className={styles.uploadLabel}>
                        <div className={styles.uploadIcon}>📷</div>
                        <p>Click to upload or drag and drop</p>
                        <p className="text-sm" style={{ opacity: 0.7 }}>
                            PNG, JPG up to 10MB
                        </p>
                    </label>
                </div>
            ) : (
                <div className={styles.previewSection}>
                    <div className={styles.comparison}>
                        <div className={styles.previewContainer}>
                            <h4>Original</h4>
                            <img src={previewUrl!} alt="Original" className={styles.preview} />
                        </div>

                        {processedUrl && (
                            <div className={styles.previewContainer}>
                                <h4>Processed</h4>
                                <img src={processedUrl} alt="Processed" className={styles.preview} />
                            </div>
                        )}
                    </div>

                    {!processedUrl && !processing && (
                        <div className={styles.methodSelection}>
                            <label>
                                <input
                                    type="radio"
                                    value="advanced"
                                    checked={method === 'advanced'}
                                    onChange={(e) => setMethod(e.target.value as 'advanced')}
                                />
                                ⭐ AI Background Removal (Recommended - 15-30 seconds)
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    value="simple"
                                    checked={method === 'simple'}
                                    onChange={(e) => setMethod(e.target.value as 'simple')}
                                />
                                Simple (Fast - works best with white backgrounds)
                            </label>
                        </div>
                    )}

                    {processing && (
                        <div className={styles.progressContainer}>
                            <div className={styles.progressBar}>
                                <div
                                    className={styles.progressFill}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="text-sm" style={{ textAlign: 'center', marginTop: '8px' }}>
                                {method === 'advanced'
                                    ? 'Processing with AI... This may take 15-30 seconds'
                                    : 'Removing background...'}
                            </p>
                        </div>
                    )}

                    {error && (
                        <div className={styles.error}>{error}</div>
                    )}

                    <div className={styles.actions}>
                        {!processedUrl ? (
                            <>
                                <button
                                    onClick={handleProcessImage}
                                    disabled={processing}
                                    className="glass-button"
                                >
                                    {processing ? 'Processing...' : 'Remove Background'}
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="glass-button"
                                    style={{ opacity: 0.7 }}
                                >
                                    Choose Different Image
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleReset}
                                    className="glass-button"
                                >
                                    ✓ Use This Image
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="glass-button"
                                    style={{ opacity: 0.7 }}
                                >
                                    Try Again
                                </button>
                            </>
                        )}

                        {onCancel && (
                            <button
                                onClick={onCancel}
                                className="glass-button"
                                style={{ opacity: 0.5 }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>
            )}

            <div className={styles.tips}>
                <p className="text-sm">💡 <strong>Tips for best results:</strong></p>
                <ul className="text-sm">
                    <li>Use well-lit photos with clear backgrounds</li>
                    <li>White or solid color backgrounds work best</li>
                    <li>Avoid busy patterns in the background</li>
                    <li>Center the clothing item in the frame</li>
                </ul>
            </div>
        </div>
    );
}
