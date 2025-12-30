import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.nav}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    Infinity <span className={styles.logoHighlight}>Education</span>
                </Link>
                <div className={styles.links}>
                    <Link href="/" className={styles.link}>Home</Link>
                    <Link href="/study-material/class-10" className={styles.link}>Class 10</Link>
                </div>
            </div>
        </nav>
    );
}
