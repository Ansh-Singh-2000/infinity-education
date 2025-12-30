import class10Data from '../../class-10-ncert-pdfs.json';

export interface Chapter {
    id: number;
    title: string;
    pdfUrl: string;
    category?: string;
}

const mapSubjectToSlug = (subjectName: string): { slug: string; category?: string } => {
    if (subjectName === 'Mathematics') return { slug: 'mathematics' };
    if (subjectName === 'Science') return { slug: 'science' };

    if (subjectName.startsWith('Social Science')) {
        const category = subjectName.split(' - ')[1];
        return { slug: 'social-science', category: category || 'General' };
    }

    if (subjectName.startsWith('English')) {
        // Extract "First Flight" or other book names if needed, or just group under English
        const match = subjectName.match(/\((.*?)\)/);
        const category = match ? match[1] : 'General';
        return { slug: 'english', category };
    }

    if (subjectName.startsWith('Hindi')) {
        const match = subjectName.match(/\((.*?)\)/);
        const category = match ? match[1] : 'General';
        return { slug: 'hindi', category };
    }

    return { slug: 'unknown' };
};

const chaptersData: Record<string, Chapter[]> = {};

// Process the JSON data
class10Data.subjects.forEach((subject) => {
    const { slug, category } = mapSubjectToSlug(subject.subject);

    if (!chaptersData[slug]) {
        chaptersData[slug] = [];
    }

    subject.chapters.forEach((chapter) => {
        chaptersData[slug].push({
            id: chapter.no,
            title: chapter.name,
            pdfUrl: chapter.url,
            category: category // This separates History, Geography etc under Social Science, or Books under Hindi
        });
    });
});

export const chapters = chaptersData;
