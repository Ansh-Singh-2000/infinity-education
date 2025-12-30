'use client';

import { motion } from 'framer-motion';
import { Chapter } from '@/data/chapters';
import { BookText, ExternalLink, ChevronRight } from 'lucide-react';

interface ChapterListProps {
    chapters: Chapter[];
    categories: string[];
    groupedChapters: Record<string, Chapter[]>;
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
};

export default function ChapterList({ categories, groupedChapters }: ChapterListProps) {
    return (
        <div className="space-y-10">
            {categories.map((category, categoryIndex) => (
                <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: categoryIndex * 0.1 }}
                    className="space-y-4"
                >
                    {categories.length > 1 && (
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-px bg-white/10 flex-1" />
                            <h2 className="text-lg font-bold text-primary uppercase tracking-wider px-4 py-1 rounded-full bg-primary/10 border border-primary/20">
                                {category}
                            </h2>
                            <div className="h-px bg-white/10 flex-1" />
                        </div>
                    )}

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid gap-4"
                    >
                        {groupedChapters[category].map((chapter) => (
                            <motion.div
                                variants={item}
                                key={chapter.id}
                                className="glass-panel p-5 flex items-center justify-between group hover:bg-card-hover/90 transition-all border-white/5"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-card-bg border border-white/5 flex items-center justify-center text-foreground-muted group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                                        <BookText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors duration-300">
                                            {chapter.title}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs font-medium px-2 py-0.5 rounded bg-white/5 text-foreground-muted">
                                                Chapter {chapter.id}
                                            </span>
                                            <span className="text-xs text-foreground-muted">PDF Resource</span>
                                        </div>
                                    </div>
                                </div>

                                <a
                                    href={chapter.pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden sm:flex px-5 py-2.5 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-white text-sm font-semibold transition-all items-center gap-2 group/btn"
                                >
                                    <span>Read Chapter</span>
                                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                </a>

                                {/* Mobile Icon Only Button */}
                                <a
                                    href={chapter.pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="sm:hidden w-10 h-10 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </a>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            ))}

            {categories.length === 0 && (
                <div className="text-center py-24 bg-card/30 rounded-3xl border border-dashed border-white/10">
                    <BookText className="w-12 h-12 text-foreground-muted mx-auto mb-4 opacity-50" />
                    <p className="text-foreground-muted text-lg">No chapters available yet for this subject.</p>
                </div>
            )}
        </div>
    );
}
