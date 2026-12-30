// Curated, accessible color palettes for departments and avatars
const DEPARTMENT_PALETTES = [
  { bg: '#eef2ff', text: '#4338ca', bar: '#4f46e5' }, // Indigo
  { bg: '#ecfdf5', text: '#047857', bar: '#10b981' }, // Emerald
  { bg: '#f0f9ff', text: '#0369a1', bar: '#0ea5e9' }, // Sky
  { bg: '#fffbeb', text: '#b45309', bar: '#f59e0b' }, // Amber
  { bg: '#f5f3ff', text: '#6d28d9', bar: '#8b5cf6' }, // Violet
  { bg: '#fef2f2', text: '#b91c1c', bar: '#ef4444' }, // Rose
  { bg: '#f0fdfa', text: '#0f766e', bar: '#14b8a6' }, // Teal
  { bg: '#fdf2f8', text: '#be185d', bar: '#ec4899' }, // Pink
];

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #6366f1, #4f46e5)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #0ea5e9, #0284c7)',
  'linear-gradient(135deg, #8b5cf6, #6d28d9)',
  'linear-gradient(135deg, #f59e0b, #d97706)',
  'linear-gradient(135deg, #ec4899, #db2777)',
  'linear-gradient(135deg, #14b8a6, #0d9488)',
];

/**
 * Simple deterministic string hash so the same department/name always gets the same color.
 */
function hashString(value = '') {
  let hash = 0;
  const text = String(value).trim().toLowerCase();
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 100000;
  }
  return Math.abs(hash);
}

/**
 * Return consistent badge and bar colors for a department name.
 */
export function getDepartmentStyle(department) {
  const index = hashString(department) % DEPARTMENT_PALETTES.length;
  return DEPARTMENT_PALETTES[index];
}

/**
 * Return a consistent avatar gradient background for a student name.
 */
export function getAvatarGradient(name) {
  const index = hashString(name) % AVATAR_GRADIENTS.length;
  return AVATAR_GRADIENTS[index];
}

/**
 * Extract up to two uppercase initials from a full name.
 */
export function getInitials(name = '') {
  const parts = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Format academic year cleanly (e.g. 1 -> "1st Year", 2026 -> "Year 2026").
 */
export function formatYearLabel(year) {
  const num = Number(year);
  if (!Number.isFinite(num) || num <= 0) return '—';

  if (num > 10) return `Year ${num}`;

  const mod100 = num % 100;
  let suffix = 'th';
  if (mod100 < 11 || mod100 > 13) {
    if (num % 10 === 1) suffix = 'st';
    else if (num % 10 === 2) suffix = 'nd';
    else if (num % 10 === 3) suffix = 'rd';
  }
  return `${num}${suffix} Year`;
}

/**
 * Short year label for vertical bar chart axis (e.g. 1 -> "Yr 1").
 */
export function formatShortYear(year) {
  const num = Number(year);
  if (!Number.isFinite(num) || num <= 0) return '—';
  return num > 10 ? String(num) : `Year ${num}`;
}

/**
 * Aggregate department-wise student counts, sorted descending by count.
 */
export function getDepartmentStats(students) {
  const map = new Map();

  students.forEach((student) => {
    const dept = (student.department || 'Unassigned').trim() || 'Unassigned';
    map.set(dept, (map.get(dept) || 0) + 1);
  });

  const total = students.length || 1;
  return Array.from(map.entries())
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
      style: getDepartmentStyle(name),
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/**
 * Aggregate year-wise student counts, sorted ascending by year.
 */
export function getYearStats(students) {
  const map = new Map();

  students.forEach((student) => {
    const year = Number(student.year);
    if (!Number.isFinite(year) || year <= 0) return;
    map.set(year, (map.get(year) || 0) + 1);
  });

  const total = students.length || 1;
  return Array.from(map.entries())
    .map(([year, count]) => ({
      year,
      label: formatShortYear(year),
      fullLabel: formatYearLabel(year),
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => a.year - b.year);
}

/**
 * Return the most recently added students (highest IDs first).
 */
export function getRecentStudents(students, limit = 5) {
  return [...students]
    .sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0))
    .slice(0, limit);
}

/**
 * Return unique sorted department names from the student list.
 */
export function getUniqueDepartments(students) {
  const set = new Set();
  students.forEach((s) => {
    const dept = (s.department || '').trim();
    if (dept) set.add(dept);
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

/**
 * Return unique sorted academic years from the student list.
 */
export function getUniqueYears(students) {
  const set = new Set();
  students.forEach((s) => {
    const yr = Number(s.year);
    if (Number.isFinite(yr) && yr > 0) set.add(yr);
  });
  return Array.from(set).sort((a, b) => a - b);
}
