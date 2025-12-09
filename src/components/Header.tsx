import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={`${styles.header} glass`}>
            <div className={styles.container}>
                <h1 className={styles.logo}>
                    Wardrobe<span className={styles.ai}>AI</span>
                </h1>
                <button className={styles.profileButton}>
                    <div className={styles.avatar}>S</div>
                </button>
            </div>
        </header>
    );
}
