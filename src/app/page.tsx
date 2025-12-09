"use client";

import { useState } from "react";
import WardrobeGrid from "@/components/WardrobeGrid";
import AddItemModal from "@/components/AddItemModal";

export default function Home() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <>
      <div style={{ marginBottom: '24px' }}>
        <h2 className="text-h1 text-gradient">My Closet</h2>
        <p className="text-sm">Manage your digital wardrobe</p>
      </div>
      <WardrobeGrid />

      {/* Floating Add Button */}
      <button
        onClick={() => {
          console.log('Add button clicked');
          setShowAddModal(true);
        }}
        className="glass-button"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          fontSize: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          zIndex: 100,
        }}
      >
        +
      </button>

      {/* Add Item Modal */}
      {showAddModal && (
        <AddItemModal onClose={() => {
          console.log('Closing modal');
          setShowAddModal(false);
        }} />
      )}
    </>
  );
}
