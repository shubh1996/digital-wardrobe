"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

// Simple Icon Components
const HomeIcon = ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "var(--primary)" : "var(--foreground)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: active ? 1 : 0.6 }}>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
);

const SearchIcon = ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "var(--primary)" : "var(--foreground)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: active ? 1 : 0.6 }}>
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const PlusIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const HangerIcon = ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "var(--primary)" : "var(--foreground)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: active ? 1 : 0.6 }}>
        <path d="M12.55 3.16l-.28 3.55"></path>
        <path d="M8.3 6.78c-.73.18-1.5.3-2.3 2.5a2 2 0 0 0 1.2 2.5l5.22 1.94"></path>
        <path d="M15.7 6.78c.73.18 1.5.3 2.3 2.5a2 2 0 0 1-1.2 2.5l-5.22 1.94"></path>
        <path d="M12 13.72v8.28"></path>
    </svg>
);

const UserIcon = ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "var(--primary)" : "var(--foreground)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: active ? 1 : 0.6 }}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

export default function Navbar({ onUploadClick }: { onUploadClick?: () => void }) {
    const pathname = usePathname();

    return (
        <nav className={styles.navbar}>
            <div className={styles.navContainer}>
                <Link href="/" className={styles.navItem}>
                    <HomeIcon active={pathname === "/"} />
                    <span className={pathname === "/" ? styles.activeLabel : styles.label}>Home</span>
                </Link>

                <Link href="/search" className={styles.navItem}>
                    <SearchIcon active={pathname === "/search"} />
                    <span className={pathname === "/search" ? styles.activeLabel : styles.label}>Search</span>
                </Link>

                {/* FAB in the middle */}
                <div className={styles.fabContainer}>
                    <button className={styles.fab} onClick={onUploadClick}>
                        <PlusIcon />
                    </button>
                </div>

                <Link href="/outfits" className={styles.navItem}>
                    <HangerIcon active={pathname === "/outfits"} />
                    <span className={pathname === "/outfits" ? styles.activeLabel : styles.label}>Outfits</span>
                </Link>

                <Link href="/profile" className={styles.navItem}>
                    <UserIcon active={pathname === "/profile"} />
                    <span className={pathname === "/profile" ? styles.activeLabel : styles.label}>Profile</span>
                </Link>
            </div>
        </nav>
    );
}
