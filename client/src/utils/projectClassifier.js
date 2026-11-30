/**
 * Deterministic classifier for portfolio projects across Web, Desktop/Industrial,
 * Automation/Bots, and Mobile categories, plus Flagship tiering.
 */

const FLAGSHIP_KEYWORDS = [
    'caravane',
    'el-mouhami',
    'al-mouhami',
    'legal suite',
    'smae',
    'batimex',
    'opticut',
    'biocare',
    'stonelink',
    'hydex',
    'copy usthb',
];

export const CATEGORY_TABS = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web & 3D Platforms' },
    { id: 'desktop', label: 'Desktop & Industrial ERPs' },
    { id: 'automation', label: 'Automation & Bots' },
    { id: 'mobile', label: 'Mobile Apps' },
];

const VALID_CATEGORIES = ['web', 'desktop', 'automation', 'mobile'];

export function classifyProject(project) {
    const title = (project?.title || '').toLowerCase();
    const stack = (project?.techStack || []).map((t) => t.toLowerCase()).join(' ');

    const isFlagship = FLAGSHIP_KEYWORDS.some((kw) => title.includes(kw));

    if (VALID_CATEGORIES.includes(project?.category)) {
        return { category: project.category, isFlagship };
    }

    let category = 'web';

    if (
        stack.includes('react native') ||
        stack.includes('expo') ||
        title.includes('chebka') ||
        title.includes('bookworm') ||
        title.includes('music-stream') ||
        title.includes('x-clone')
    ) {
        category = 'mobile';
    } else if (
        title.includes('bot-se') ||
        title.includes('bot-radar') ||
        title.includes('tenderradar') ||
        title.includes('bot-eco') ||
        title.includes('bot-audit') ||
        title.includes('visa & portal') ||
        title.includes('bot-usa') ||
        title.includes('bot-spain') ||
        title.includes('stonelink') ||
        stack.includes('puppeteer') ||
        stack.includes('ghost-cursor')
    ) {
        category = 'automation';
    } else if (
        stack.includes('electron') ||
        stack.includes('tauri') ||
        stack.includes('rust') ||
        title.includes('el-mouhami') ||
        title.includes('al-mouhami') ||
        title.includes('legal suite') ||
        title.includes('perfect metal') ||
        title.includes('opticut') ||
        title.includes('maintenx') ||
        title.includes('biocare') ||
        title.includes('distrifleet')
    ) {
        category = 'desktop';
    }

    return { category, isFlagship };
}

export function getCategoryLabel(category) {
    switch (category) {
        case 'desktop':
            return 'Desktop & Industrial';
        case 'automation':
            return 'Automation & AI';
        case 'mobile':
            return 'Mobile App';
        default:
            return 'Web Platform';
    }
}
