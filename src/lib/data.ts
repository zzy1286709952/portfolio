/**
 * Data fetching functions for public pages.
 * Reads from the database API endpoints so changes in admin are reflected immediately.
 */

const API_BASE = "/api/content";

export async function getSiteSettings() {
  try {
    const res = await fetch(`${API_BASE}/site`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getTimeline() {
  try {
    const res = await fetch(`${API_BASE}/timeline`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function getProjects() {
  try {
    const res = await fetch(`${API_BASE}/projects`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function getSkills() {
  try {
    const res = await fetch(`${API_BASE}/skills`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function getGalleryPhotos() {
  try {
    const res = await fetch(`${API_BASE}/gallery`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function getBlogPosts() {
  try {
    const res = await fetch(`${API_BASE}/blog`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function getBlogPost(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/blog/${slug}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
