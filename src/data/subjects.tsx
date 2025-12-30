import { Calculator, Dna, Globe2, BookOpen, Languages, LucideIcon } from 'lucide-react';

export interface Subject {
    id: string;
    name: string;
    icon: LucideIcon;
    color: string;
    description: string;
    slug: string;
}

export const subjects: Subject[] = [
    {
        id: 'math',
        name: 'Mathematics',
        icon: Calculator,
        color: 'from-blue-500 to-cyan-400',
        description: 'Master numbers, algebra, and geometry with detailed NCERT solutions.',
        slug: 'mathematics'
    },
    {
        id: 'science',
        name: 'Science',
        icon: Dna,
        color: 'from-purple-500 to-pink-500',
        description: 'Explore the world of Physics, Chemistry, and Biology.',
        slug: 'science'
    },
    {
        id: 'sst',
        name: 'Social Science',
        icon: Globe2,
        color: 'from-orange-500 to-amber-400',
        description: 'History, Geography, Civics, and Economics simplified.',
        slug: 'social-science'
    },
    {
        id: 'english',
        name: 'English',
        icon: BookOpen,
        color: 'from-emerald-500 to-teal-400',
        description: 'Literature and grammar resources for perfect scores.',
        slug: 'english'
    },
    {
        id: 'hindi',
        name: 'Hindi',
        icon: Languages,
        color: 'from-rose-500 to-red-400',
        description: 'Complete NCERT guide for Kshitij, Kritika, Sparsh, and Sanchayan.',
        slug: 'hindi'
    }
];
