"use client";

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';

export default function AdminPage() {
    const { currentUser, users, addUser } = useAuth();
    const router = useRouter();

    const [name, setName] = useState('');
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');

    if (!currentUser?.isAdmin) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2 className="text-h1">Access Denied</h2>
                <p>You do not have permission to view this page.</p>
                <button className="glass-button" style={{ marginTop: '20px' }} onClick={() => router.push('/')}>
                    Return Home
                </button>
            </div>
        );
    }

    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (users.some(u => u.uid === loginId)) {
            alert("User ID already exists!");
            return;
        }

        addUser({
            uid: loginId,
            name: name,
            // password: password, // removed as not in UserProfile
            isAdmin: false
        });

        setName('');
        setLoginId('');
        setPassword('');
        alert("User added successfully!");
    };

    return (
        <div className={styles.container}>
            <h2 className="text-h1 text-gradient">Admin Panel</h2>
            <p className="text-sm" style={{ marginBottom: '24px' }}>Manage authorized users</p>

            <div className={`${styles.card} glass-panel`}>
                <h3>Add New User</h3>
                <form onSubmit={handleAddUser} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label>Name</label>
                        <input
                            className={styles.input}
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Login ID</label>
                        <input
                            className={styles.input}
                            value={loginId}
                            onChange={e => setLoginId(e.target.value)}
                            placeholder="johnd"
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            className={styles.input}
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Top Secret"
                            required
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%' }}>
                        Create User
                    </button>
                </form>
            </div>

            <div className={styles.userList}>
                <h3>Existing Users ({users.length})</h3>
                <div className={styles.listContainer}>
                    {users.map(u => (
                        <div key={u.uid} className={`${styles.userCard} glass-card`}>
                            <div className={styles.avatar}>{u.name[0]}</div>
                            <div className={styles.userInfo}>
                                <div className={styles.userName}>
                                    {u.name}
                                    {u.isAdmin && <span className={styles.adminBadge}>Admin</span>}
                                </div>
                                <div className={styles.userId}>@{u.uid}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
