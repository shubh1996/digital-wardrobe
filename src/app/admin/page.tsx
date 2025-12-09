"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';

type User = {
    id: string;
    name: string;
    email: string;
    is_admin: boolean;
    created_at: string;
};

export default function AdminPage() {
    const { currentUser } = useAuth();
    const router = useRouter();

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch users on component mount
    useEffect(() => {
        if (currentUser?.isAdmin) {
            fetchUsers();
        }
    }, [currentUser]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/admin/users');
            const data = await response.json();

            if (response.ok) {
                setUsers(data.users || []);
            } else {
                setError(data.error || 'Failed to fetch users');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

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

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const response = await fetch('/api/admin/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password, name }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('User created successfully!');
                setName('');
                setEmail('');
                setPassword('');
                fetchUsers(); // Refresh the list
                setTimeout(() => setSuccess(''), 3000);
            } else {
                setError(data.error || 'Failed to create user');
            }
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDeleteUser = async (userId: string, userName: string) => {
        if (!confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
            return;
        }

        try {
            setError('');
            const response = await fetch(`/api/admin/users?id=${userId}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('User deleted successfully');
                fetchUsers(); // Refresh the list
                setTimeout(() => setSuccess(''), 3000);
            } else {
                setError(data.error || 'Failed to delete user');
            }
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleToggleAdmin = async (user: User) => {
        try {
            setError('');
            const response = await fetch(`/api/admin/users/${user.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ is_admin: !user.is_admin }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess(`${user.name} admin status updated`);
                fetchUsers(); // Refresh the list
                setTimeout(() => setSuccess(''), 3000);
            } else {
                setError(data.error || 'Failed to update user');
            }
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className={styles.container}>
            <h2 className="text-h1 text-gradient">Admin Panel</h2>
            <p className="text-sm" style={{ marginBottom: '24px' }}>Manage authorized users</p>

            {error && (
                <div style={{
                    padding: '12px 16px',
                    marginBottom: '20px',
                    background: 'rgba(220, 38, 38, 0.1)',
                    border: '1px solid rgba(220, 38, 38, 0.3)',
                    borderRadius: '8px',
                    color: '#ef4444'
                }}>
                    {error}
                </div>
            )}

            {success && (
                <div style={{
                    padding: '12px 16px',
                    marginBottom: '20px',
                    background: 'rgba(34, 197, 94, 0.1)',
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '8px',
                    color: '#22c55e'
                }}>
                    {success}
                </div>
            )}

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
                        <label>Email</label>
                        <input
                            className={styles.input}
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Password (min 6 characters)</label>
                        <input
                            className={styles.input}
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            minLength={6}
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%' }}>
                        Create User
                    </button>
                </form>
            </div>

            <div className={styles.userList}>
                <h3>Existing Users ({users.length})</h3>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>Loading users...</div>
                ) : users.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', opacity: 0.7 }}>
                        No users found. Create your first user above.
                    </div>
                ) : (
                    <div className={styles.listContainer}>
                        {users.map(u => (
                            <div key={u.id} className={`${styles.userCard} glass-card`}>
                                <div className={styles.avatar}>{u.name[0]?.toUpperCase()}</div>
                                <div className={styles.userInfo}>
                                    <div className={styles.userName}>
                                        {u.name}
                                        {u.is_admin && <span className={styles.adminBadge}>Admin</span>}
                                    </div>
                                    <div className={styles.userId}>{u.email}</div>
                                    <div className={styles.userDate}>
                                        Joined: {new Date(u.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className={styles.userActions}>
                                    <button
                                        onClick={() => handleToggleAdmin(u)}
                                        className="glass-button"
                                        style={{
                                            padding: '6px 12px',
                                            fontSize: '0.85rem',
                                            marginRight: '8px'
                                        }}
                                        title={u.is_admin ? 'Revoke admin' : 'Make admin'}
                                    >
                                        {u.is_admin ? '👤 Revoke Admin' : '⭐ Make Admin'}
                                    </button>
                                    <button
                                        onClick={() => handleDeleteUser(u.id, u.name)}
                                        className="glass-button"
                                        style={{
                                            padding: '6px 12px',
                                            fontSize: '0.85rem',
                                            background: 'rgba(220, 38, 38, 0.1)',
                                            border: '1px solid rgba(220, 38, 38, 0.3)',
                                            color: '#ef4444'
                                        }}
                                        disabled={u.id === currentUser?.id}
                                        title={u.id === currentUser?.id ? 'Cannot delete yourself' : 'Delete user'}
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
