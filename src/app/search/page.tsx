"use client";

import { useState } from 'react';
import { useWardrobe } from '@/contexts/WardrobeContext';
import styles from './page.module.css';

export default function SearchPage() {
    const { items } = useWardrobe();
    const [query, setQuery] = useState('');

    const filteredItems = items.filter(item =>
        item.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <div className={styles.header}>
                <h2 className="text-h1">Search</h2>
                <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '8px 16px' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5, marginRight: '8px' }}>
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                        className={styles.searchInput}
                        placeholder="Search items..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            <div className={styles.results}>
                {filteredItems.map(item => (
                    <div key={item.id} className={styles.resultItem}>
                        <img src={item.imageUrl} className={styles.thumb} />
                        <div className={styles.info}>
                            <span className={styles.category}>{item.category}</span>
                            <span className={styles.date}>{new Date(item.dateAdded).toLocaleDateString()}</span>
                        </div>
                    </div>
                ))}
                {filteredItems.length === 0 && (
                    <p className="text-sm" style={{ textAlign: 'center', marginTop: '40px' }}>No items found.</p>
                )}
            </div>
        </div>
    );
}
