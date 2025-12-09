"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ClothingItem = {
    id: string;
    imageUrl: string;
    category: string;
    dateAdded: Date;
};

interface WardrobeContextType {
    items: ClothingItem[];
    addItem: (file: File, category: string) => Promise<void>;
    isProcessing: boolean;
    categories: string[];
}


const WardrobeContext = createContext<WardrobeContextType | undefined>(undefined);

export const WardrobeProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<ClothingItem[]>([
        { id: '1', imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Tops', dateAdded: new Date() },
        { id: '2', imageUrl: 'https://images.unsplash.com/photo-1551028919-ac6635f0e5c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Outerwear', dateAdded: new Date() },
        { id: '3', imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'Shirts', dateAdded: new Date() },
    ]);

    const [isProcessing, setIsProcessing] = useState(false);

    const addItem = async (file: File, category: string) => {
        setIsProcessing(true);
        // Simulate AI Cleaning and Upload
        console.log("Processing image...", file.name);

        await new Promise(resolve => setTimeout(resolve, 2000)); // Mock delay

        const newItem: ClothingItem = {
            id: Math.random().toString(36).substr(2, 9),
            imageUrl: URL.createObjectURL(file), // Local preview
            category: category,
            dateAdded: new Date(),
        };

        setItems(prev => [newItem, ...prev]);
        setIsProcessing(false);
    };

    const categories = Array.from(new Set(items.map(i => i.category)));

    return (
        <WardrobeContext.Provider value={{ items, addItem, isProcessing, categories }}>
            {children}
        </WardrobeContext.Provider>
    );
};

export const useWardrobe = () => {
    const context = useContext(WardrobeContext);
    if (!context) {
        throw new Error('useWardrobe must be used within a WardrobeProvider');
    }
    return context;
};

