'use client';

import Link from 'next/link';
import { subjects } from '@/data/subjects';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Class10Page() {
    return (
        <main className="min-h-screen pt-32 pb-20 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        <span className="text-foreground">Class 10 </span>
                        <span className="text-gradient">Study Material</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-foreground-muted text-lg max-w-2xl mx-auto"
                    >
                        Select a subject to access organized NCERT PDF chapters, ensuring you have the best resources for your board exams.
                    </motion.p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {subjects.map((subject) => (
                        <Link
                            key={subject.id}
                            href={`/study-material/class-10/${subject.slug}`}
                            className="group relative block h-full"
                        >
                            <motion.div variants={item} className="h-full">
                                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl -z-10 blur-2xl ${subject.color}`} />

                                <div className="glass-panel h-full p-8 flex flex-col items-start gap-6 hover:-translate-y-2 transition-transform duration-300 rounded-3xl border-white/5 hover:border-white/10">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${subject.color} shadow-lg shadow-black/20`}>
                                        <subject.icon className="w-8 h-8 text-white" />
                                    </div>

                                    <div className="space-y-3">
                                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                            {subject.name}
                                        </h3>
                                        <p className="text-base text-foreground-muted leading-relaxed">
                                            {subject.description}
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-4 flex items-center text-sm font-semibold text-primary group/link">
                                        <span>View Chapters</span>
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </motion.div>
            </div>
        </main>
    );
}
