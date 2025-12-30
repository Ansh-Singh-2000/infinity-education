import Link from 'next/link';
import { notFound } from 'next/navigation';
import { subjects } from '@/data/subjects';
import { chapters } from '@/data/chapters';
import ChapterList from '@/components/ChapterList';
import { ArrowLeft } from 'lucide-react';

// Generate static params for all subjects to support static export
export function generateStaticParams() {
    return subjects.map((subject) => ({
        subject: subject.slug,
    }));
}

interface PageProps {
    params: Promise<{
        subject: string;
    }>;
}

export default async function SubjectPage({ params }: PageProps) {
    const { subject: subjectSlug } = await params;

    const subjectData = subjects.find(s => s.slug === subjectSlug);

    if (!subjectData) {
        notFound();
    }

    const subjectChapters = chapters[subjectSlug] || [];

    // Determine gradient based on subject (rudimentary mapping, could be improved)
    let gradientClass = "from-primary/20 to-secondary/20";
    if (subjectData.slug === 'mathematics') gradientClass = "from-blue-500/20 to-cyan-400/20";
    if (subjectData.slug === 'science') gradientClass = "from-purple-500/20 to-pink-500/20";
    if (subjectData.slug === 'social-science') gradientClass = "from-orange-500/20 to-amber-400/20";
    if (subjectData.slug === 'english') gradientClass = "from-emerald-500/20 to-teal-400/20";
    if (subjectData.slug === 'hindi') gradientClass = "from-rose-500/20 to-red-400/20";

    // Group chapters by category
    const groupedChapters = subjectChapters.reduce((acc, chapter) => {
        const category = chapter.category || 'All Chapters';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(chapter);
        return acc;
    }, {} as Record<string, typeof subjectChapters>);

    const categories = Object.keys(groupedChapters);

    const Icon = subjectData.icon;

    return (
        <main className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden">
            {/* Background ambient glow matching subject */}
            <div className={`absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b ${gradientClass} blur-[120px] -z-10 opacity-60`} />

            <div className="container mx-auto max-w-5xl">
                <div className="mb-12">
                    <Link
                        href="/study-material/class-10"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-foreground-muted hover:text-primary mb-6 transition-colors px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 w-fit"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Subjects
                    </Link>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-6xl font-bold flex items-center gap-4 text-white">
                                <div className={`p-3 rounded-2xl bg-gradient-to-br ${subjectData.color} shadow-lg shadow-black/20`}>
                                    <Icon className="w-10 h-10 md:w-12 md:h-12 text-white" />
                                </div>
                                <span>{subjectData.name}</span>
                            </h1>
                            <p className="text-lg text-foreground-muted max-w-2xl leading-relaxed pl-1">
                                {subjectData.description}
                            </p>
                        </div>
                    </div>
                </div>

                <ChapterList
                    chapters={subjectChapters}
                    categories={categories}
                    groupedChapters={groupedChapters}
                />
            </div>
        </main>
    );
}
