import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                        <span className="font-bold text-xl">∞</span>
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-white text-lg">Infinity</span>
                        <span className="text-xs text-foreground-muted tracking-wide uppercase">Education</span>
                    </div>
                </Link>
                <div className="flex items-center gap-8">
                    <Link href="/" className="hidden md:block text-sm font-medium text-foreground-muted hover:text-white transition-colors">
                        Home
                    </Link>
                    <Link href="/study-material/class-10" className="h-10 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-sm font-medium text-white transition-all flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Class 10
                    </Link>
                </div>
            </div>
        </nav>
    );
}
