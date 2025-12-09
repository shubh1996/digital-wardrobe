"use client";

import { useState } from "react";
import { useWardrobe } from "@/contexts/WardrobeContext";
import styles from "./WardrobeGrid.module.css";

export default function WardrobeGrid() {
    const { items, categories } = useWardrobe();
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredItems = activeFilter === 'All'
        ? items
        : items.filter(item => item.category === activeFilter);

    if (items.length === 0) {
        return (
            <div className={styles.emptyState}>
                <p>Your wardrobe is empty.</p>
                <p className="text-sm">Tap the + button to add your first item!</p>
            </div>
        );
    }

    return (
        <>
            <div className={styles.filterBar}>
                <button
                    className={`${styles.filterPill} ${activeFilter === 'All' ? styles.activePill : ''}`}
                    onClick={() => setActiveFilter('All')}
                >
                    All
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`${styles.filterPill} ${activeFilter === cat ? styles.activePill : ''}`}
                        onClick={() => setActiveFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {filteredItems.map((item) => (
                    <div
                        key={item.id}
                        className={`${styles.card} glass-card animate-enter`}
                        onClick={() => setSelectedItem(item)}
                    >
                        <div className={styles.imageContainer}>
                            {/* Note: using unoptimized for external URLs or blobs in this demo */}
                            <img src={item.imageUrl} alt={item.category} className={styles.image} />
                            <div className={styles.overlay}>
                                <span className={styles.categoryBadge}>{item.category}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedItem && (
                <div className={styles.modalBackdrop} onClick={() => setSelectedItem(null)}>
                    <div className={`${styles.modal} glass-panel`} onClick={e => e.stopPropagation()}>
                        <img src={selectedItem.imageUrl} className={styles.modalImage} />
                        <div style={{ padding: '16px' }}>
                            <h3 className="text-h1" style={{ fontSize: '1.5rem' }}>{selectedItem.category}</h3>
                            <p className="text-sm">Added on {new Date(selectedItem.dateAdded).toLocaleDateString()}</p>
                            <button
                                className="glass-button"
                                style={{ width: '100%', marginTop: '16px', background: 'linear-gradient(135deg, #ef4444, #b91c1c)' }}
                                onClick={() => {
                                    alert('Delete functionality to be implemented in context');
                                    setSelectedItem(null);
                                }}
                            >
                                Delete Item
                            </button>
                        </div>
                        <button className={styles.closeButton} onClick={() => setSelectedItem(null)}>×</button>
                    </div>
                </div>
            )}
        </>
    );
}
