/**
 * Persistent Portfolio Storage Service
 * Handles localStorage persistence, data versioning, export/import, and factory reset.
 */

import { defaultPortfolioData } from './defaultPortfolioData';

const STORAGE_KEY = 'alan_portfolio_cms_v1';
const CURRENT_VERSION = 2;

function toWebpImage(path) {
  if (typeof path !== 'string') return path;
  if (
    (path.startsWith('/projects/') || path.startsWith('/internships/codealpha/')) &&
    path.toLowerCase().endsWith('.png')
  ) {
    return path.slice(0, -4) + '.webp';
  }
  return path;
}

function migrateStoredData(parsed) {
  const version = parsed.version || 1;

  // Always normalize legacy .png project & internship paths to optimized .webp
  const projects = Array.isArray(parsed.projects)
    ? parsed.projects.map((p) => ({ ...p, image: toWebpImage(p.image) }))
    : defaultPortfolioData.projects;

  const internships = Array.isArray(parsed.internships)
    ? parsed.internships.map((prov) => ({
        ...prov,
        programs: Array.isArray(prov.programs)
          ? prov.programs.map((prog) => ({
              ...prog,
              projects: Array.isArray(prog.projects)
                ? prog.projects.map((pr) => ({ ...pr, image: toWebpImage(pr.image) }))
                : prog.projects,
            }))
          : prov.programs,
      }))
    : defaultPortfolioData.internships;

  let mergedProjects = projects;
  let mergedHeroAbout = { ...defaultPortfolioData.heroAbout, ...(parsed.heroAbout || {}) };
  let mergedTimeline = Array.isArray(parsed.timeline) ? parsed.timeline : defaultPortfolioData.timeline;
  let lastUpdatedDate = parsed.lastUpdatedDate || defaultPortfolioData.lastUpdatedDate;

  // One-time v1 -> v2 upgrade: inject AXENDRA & KAMPLYRA ownership updates without wiping user edits
  if (version < CURRENT_VERSION) {
    const existingIds = new Set(mergedProjects.map((p) => p.id));
    const additions = defaultPortfolioData.projects.filter(
      (p) => (p.id === 101 || p.id === 102) && !existingIds.has(p.id)
    );
    if (additions.length > 0) {
      const featured = mergedProjects.filter((p) => p.featured);
      const rest = mergedProjects.filter((p) => !p.featured);
      mergedProjects = [...featured, ...additions, ...rest];
    }

    // Update Log Froze Marketplace preview/description if unchanged
    mergedProjects = mergedProjects.map((p) =>
      p.id === 100
        ? {
            ...p,
            description: defaultPortfolioData.projects[0].description,
            tag: defaultPortfolioData.projects[0].tag,
          }
        : p
    );

    mergedHeroAbout = {
      ...mergedHeroAbout,
      introParagraphs: defaultPortfolioData.heroAbout.introParagraphs,
    };

    const existingTitles = new Set(mergedTimeline.map((t) => t.title));
    const missingTimeline = defaultPortfolioData.timeline.filter(
      (t) => !existingTitles.has(t.title)
    );
    if (missingTimeline.length > 0) {
      mergedTimeline = [
        ...mergedTimeline.filter((t) => t.title !== 'Final Semester BSCS'),
        ...missingTimeline,
      ];
    }

    if (lastUpdatedDate === 'September 18, 2026') {
      lastUpdatedDate = defaultPortfolioData.lastUpdatedDate;
    }
  }

  return {
    ...defaultPortfolioData,
    ...parsed,
    version: CURRENT_VERSION,
    lastUpdatedDate,
    heroAbout: mergedHeroAbout,
    projects: mergedProjects,
    internships,
    timeline: mergedTimeline,
    sections: { ...defaultPortfolioData.sections, ...(parsed.sections || {}) },
  };
}

export function loadPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      savePortfolioData(defaultPortfolioData);
      return defaultPortfolioData;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return defaultPortfolioData;
    }
    const migrated = migrateStoredData(parsed);
    if ((parsed.version || 1) < CURRENT_VERSION) {
      savePortfolioData(migrated);
    }
    return migrated;
  } catch (err) {
    console.warn('Failed to load stored portfolio data, falling back to default:', err);
    return defaultPortfolioData;
  }
}

export function savePortfolioData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    console.error('Failed to save portfolio data:', err);
    return false;
  }
}

export function resetPortfolioData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    savePortfolioData(defaultPortfolioData);
    return defaultPortfolioData;
  } catch (err) {
    console.error('Failed to reset portfolio data:', err);
    return defaultPortfolioData;
  }
}

export function exportPortfolioData() {
  const current = loadPortfolioData();
  return JSON.stringify(current, null, 2);
}

export function importPortfolioData(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid JSON format');
    }
    savePortfolioData(parsed);
    return { success: true, data: parsed };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
