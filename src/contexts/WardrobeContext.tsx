"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthContext';

export type ClothingItem = {
    id: string;
    imageUrl: string;
    category: string;
    color?: string;
    season?: string;
    brand?: string;
    notes?: string;
    dateAdded: Date;
};

interface WardrobeContextType {
    items: ClothingItem[];
    addItem: (file: File, category: string, metadata?: Partial<ClothingItem>) => Promise<void>;
    deleteItem: (id: string) => Promise<void>;
    isProcessing: boolean;
    categories: string[];
}

const WardrobeContext = createContext<WardrobeContextType | undefined>(undefined);

export const WardrobeProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<ClothingItem[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const { currentUser } = useAuth();

    // Load items from Supabase
    useEffect(() => {
        if (currentUser) {
            loadItems();
        } else {
            setItems([]);
        }
    }, [currentUser]);

    const loadItems = async () => {
        if (!currentUser) return;

        try {
            const { data, error } = await supabase
                .from('wardrobe_items')
                .select('*')
                .eq('user_id', currentUser.id)
                .order('created_at', { ascending: false });

            if (!error && data) {
                setItems(data.map(item => ({
                    id: item.id,
                    imageUrl: item.image_url,
                    category: item.category,
                    color: item.color,
                    season: item.season,
                    brand: item.brand,
                    notes: item.notes,
                    dateAdded: new Date(item.created_at)
                })));
            }
        } catch (err) {
            console.error('Error loading wardrobe items:', err);
        }
    };

    const addItem = async (file: File, category: string, metadata?: Partial<ClothingItem>) => {
        if (!currentUser) {
            console.error('User must be logged in to add items');
            return;
        }

        setIsProcessing(true);

        try {
            // 1. Upload image to Supabase Storage
            const fileExt = file.name.split('.').pop();
            const fileName = `${currentUser.id}/${Date.now()}.${fileExt}`;

            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('wardrobe-images')
                .upload(fileName, file, {
                    cacheControl: '3600',
                    upsert: false
                });

            if (uploadError) {
                console.error('Upload error:', uploadError);
                throw uploadError;
            }

            // 2. Get public URL
            const { data: { publicUrl } } = supabase.storage
                .from('wardrobe-images')
                .getPublicUrl(fileName);

            // 3. Save to database
            const { data: itemData, error: dbError } = await supabase
                .from('wardrobe_items')
                .insert([{
                    user_id: currentUser.id,
                    image_url: publicUrl,
                    category: category,
                    color: metadata?.color,
                    season: metadata?.season,
                    brand: metadata?.brand,
                    notes: metadata?.notes
                }])
                .select()
                .single();

            if (!dbError && itemData) {
                // Add to local state
                const newItem: ClothingItem = {
                    id: itemData.id,
                    imageUrl: itemData.image_url,
                    category: itemData.category,
                    color: itemData.color,
                    season: itemData.season,
                    brand: itemData.brand,
                    notes: itemData.notes,
                    dateAdded: new Date(itemData.created_at)
                };
                setItems(prev => [newItem, ...prev]);
            }
        } catch (err) {
            console.error('Error adding item:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const deleteItem = async (id: string) => {
        if (!currentUser) return;

        try {
            // Get the item to find the image URL
            const item = items.find(i => i.id === id);
            if (!item) return;

            // Delete from database
            const { error: dbError } = await supabase
                .from('wardrobe_items')
                .delete()
                .eq('id', id)
                .eq('user_id', currentUser.id);

            if (!dbError) {
                // Delete from storage
                const fileName = item.imageUrl.split('/').pop();
                if (fileName) {
                    await supabase.storage
                        .from('wardrobe-images')
                        .remove([`${currentUser.id}/${fileName}`]);
                }

                // Remove from local state
                setItems(prev => prev.filter(i => i.id !== id));
            }
        } catch (err) {
            console.error('Error deleting item:', err);
        }
    };

    const categories = Array.from(new Set(items.map(i => i.category)));

    return (
        <WardrobeContext.Provider value={{ items, addItem, deleteItem, isProcessing, categories }}>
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
