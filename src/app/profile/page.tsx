"use client";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { currentUser, logout } = useAuth();
    const router = useRouter();

    if (!currentUser) return null;

    return (
        <div>
            <h2 className="text-h1">Profile</h2>

            <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', marginBottom: '24px' }}>
                <div style={{
                    width: '80px', height: '80px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    margin: '0 auto 16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem', fontWeight: 'bold'
                }}>
                    {currentUser.name[0]}
                </div>
                <h3>{currentUser.name}</h3>
                <p className="text-sm">@{currentUser.email} {currentUser.isAdmin ? '(Admin)' : ''}</p>
            </div>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                {currentUser.isAdmin && (
                    <div
                        style={{ padding: '16px', borderBottom: '1px solid var(--surface-border)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                        onClick={() => router.push('/admin')}
                    >
                        <span>Admin Panel</span>
                        <span style={{ color: 'var(--secondary)' }}>Access &rarr;</span>
                    </div>
                )}
                <div style={{ padding: '16px', borderBottom: '1px solid var(--surface-border)' }}>
                    Settings
                </div>
                <div
                    style={{ padding: '16px', color: '#ef4444', cursor: 'pointer' }}
                    onClick={logout}
                >
                    Log Out
                </div>
            </div>
        </div>
    );
}
