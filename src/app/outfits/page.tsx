"use client";

import { useState } from 'react';
import { useWardrobe } from '@/contexts/WardrobeContext';
import styles from './page.module.css';

export default function OutfitsPage() {
    const { items } = useWardrobe();
    const [event, setEvent] = useState('');
    const [mood, setMood] = useState('');
    const [suggestion, setSuggestion] = useState<any[] | null>(null);
    const [loading, setLoading] = useState(false);

    const generateOutfit = () => {
        if (!event || !mood) return;
        setLoading(true);

        // Simulate AI thinking
        setTimeout(() => {
            // Simple random "AI" logic for demo
            const randomTop = items.find(i => i.category === 'Tops' || i.category === 'Shirts') || items[0];
            const randomBottom = items.find(i => i.category === 'Bottoms') || items[1];

            const result = items.length > 0 ? [randomTop, randomBottom].filter(Boolean) : [];
            setSuggestion(result);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <h2 className="text-h1 text-gradient">AI Stylist</h2>
            <p className="text-sm">Get an outfit suggestion for...</p>

            <div className={`${styles.form} glass-panel`}>
                <div className={styles.inputGroup}>
                    <label>Event</label>
                    <input
                        type="text"
                        placeholder="e.g. Wedding, Office, Date"
                        value={event}
                        onChange={(e) => setEvent(e.target.value)}
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Mood</label>
                    <input
                        type="text"
                        placeholder="e.g. Comfy, Sharp, Bold"
                        value={mood}
                        onChange={(e) => setMood(e.target.value)}
                        className={styles.input}
                    />
                </div>

                <button
                    className="glass-button"
                    onClick={generateOutfit}
                    disabled={loading || items.length === 0}
                    style={{ width: '100%', marginTop: '16px' }}
                >
                    {loading ? 'Consulting Stylist...' : 'Generate Outfit'}
                </button>
            </div>

            {suggestion && (
                <div className={`${styles.result} animate-enter`}>
                    <h3>Your Look</h3>
                    <div className={styles.outfitGrid}>
                        {suggestion.map((item, idx) => (
                            <div key={idx} className={styles.outfitItem}>
                                <img src={item.imageUrl} alt="Outfit item" className={styles.outfitImage} />
                            </div>
                        ))}
                    </div>
                    <p className={styles.feedback}>
                        Perfect for a <strong>{mood}</strong> look at a <strong>{event}</strong>.
                    </p>
                </div>
            )}
        </div>
    );
}
