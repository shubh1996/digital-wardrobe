"use client";

import { useState } from 'react';
import ImageUpload from './ImageUpload';
import { useWardrobe } from '@/contexts/WardrobeContext';
import styles from './AddItemModal.module.css';

type AddItemModalProps = {
    onClose: () => void;
};

const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Accessories'];
const SEASONS = ['Spring', 'Summer', 'Fall', 'Winter', 'All Season'];
const COLORS = ['Black', 'White', 'Gray', 'Brown', 'Blue', 'Red', 'Green', 'Pink', 'Yellow', 'Purple', 'Multi'];

export default function AddItemModal({ onClose }: AddItemModalProps) {
    const { addItem, isProcessing } = useWardrobe();
    const [step, setStep] = useState<'upload' | 'details'>('upload');
    const [processedBlob, setProcessedBlob] = useState<Blob | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string>('');

    // Form state
    const [category, setCategory] = useState('Tops');
    const [color, setColor] = useState('');
    const [season, setSeason] = useState('All Season');
    const [brand, setBrand] = useState('');
    const [notes, setNotes] = useState('');

    const handleImageProcessed = (blob: Blob, url: string) => {
        setProcessedBlob(blob);
        setPreviewUrl(url);
        setStep('details');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!processedBlob) return;

        // Convert blob to File
        const file = new File([processedBlob], `wardrobe-item-${Date.now()}.png`, {
            type: 'image/png'
        });

        // Add item to wardrobe
        await addItem(file, category, {
            color: color || undefined,
            season,
            brand: brand || undefined,
            notes: notes || undefined,
        });

        // Close modal
        onClose();
    };

    const handleBack = () => {
        setStep('upload');
        setProcessedBlob(null);
        setPreviewUrl('');
    };

    return (
        <div className={styles.backdrop} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeButton} onClick={onClose}>×</button>

                {step === 'upload' ? (
                    <>
                        <h2 className="text-h1 text-gradient">Add Clothing Item</h2>
                        <p className="text-sm" style={{ marginBottom: '24px' }}>
                            Upload a photo and we'll automatically remove the background
                        </p>

                        <ImageUpload
                            onImageProcessed={handleImageProcessed}
                            onCancel={onClose}
                        />
                    </>
                ) : (
                    <>
                        <h2 className="text-h1 text-gradient">Item Details</h2>
                        <p className="text-sm" style={{ marginBottom: '24px' }}>
                            Add information about your clothing item
                        </p>

                        <div className={styles.detailsContainer}>
                            <div className={styles.previewSection}>
                                <h4>Your Item</h4>
                                <img
                                    src={previewUrl}
                                    alt="Processed item"
                                    className={styles.processedPreview}
                                />
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="glass-button"
                                    style={{ width: '100%', opacity: 0.7 }}
                                >
                                    ← Use Different Image
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.inputGroup}>
                                    <label>Category *</label>
                                    <select
                                        value={category}
                                        onChange={e => setCategory(e.target.value)}
                                        className={styles.select}
                                        required
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Color</label>
                                    <select
                                        value={color}
                                        onChange={e => setColor(e.target.value)}
                                        className={styles.select}
                                    >
                                        <option value="">Select color...</option>
                                        {COLORS.map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Season</label>
                                    <select
                                        value={season}
                                        onChange={e => setSeason(e.target.value)}
                                        className={styles.select}
                                    >
                                        {SEASONS.map(s => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Brand</label>
                                    <input
                                        type="text"
                                        value={brand}
                                        onChange={e => setBrand(e.target.value)}
                                        placeholder="e.g., Nike, Zara..."
                                        className={styles.input}
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Notes</label>
                                    <textarea
                                        value={notes}
                                        onChange={e => setNotes(e.target.value)}
                                        placeholder="Any additional details..."
                                        className={styles.textarea}
                                        rows={3}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="glass-button"
                                    style={{ width: '100%', marginTop: '16px' }}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? 'Adding...' : '✓ Add to Wardrobe'}
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
