#!/usr/bin/env node
/**
 * ============================================================================
 * SYNCHRONISATION AUTOMATIQUE — Flux CERT-FR (RSS) & Activité GitHub Publique
 * ============================================================================
 * Exécuté quotidiennement par .github/workflows/sync-feeds.yml (zéro dépendance).
 * Met à jour :
 *   - data/cert-fr.json      (6 derniers bulletins officiels cert.ssi.gouv.fr)
 *   - data/github-stats.json (statistiques publiques & derniers dépôts CyprienCAV)
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DATA_DIR = resolve(ROOT, 'data');

const CERT_FR_RSS = 'https://www.cert.ssi.gouv.fr/feed/';
const GITHUB_USER = 'CyprienCAV';

function decodeXmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? decodeXmlEntities(m[1]) : '';
}

function parseCertFrRss(xml) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const raw of itemMatches.slice(0, 6)) {
    const title = extractTag(raw, 'title');
    const link = extractTag(raw, 'link');
    const pubDate = extractTag(raw, 'pubDate');
    const description = extractTag(raw, 'description');

    const refMatch = (link + ' ' + title).match(/CERTFR-\d{4}-[A-Z]{3}-\d+/i);
    const reference = refMatch ? refMatch[0].toUpperCase() : 'CERT-FR';
    let type = 'AVIS';
    if (reference.includes('-ALE-') || /\/alerte\//i.test(link)) type = 'ALERTE';
    else if (reference.includes('-CTI-') || /\/cti\//i.test(link)) type = 'CTI';
    else if (reference.includes('-IOC-')) type = 'IOC';

    let isoDate = new Date().toISOString().slice(0, 10);
    if (pubDate) {
      const parsed = new Date(pubDate);
      if (!Number.isNaN(parsed.getTime())) {
        isoDate = parsed.toISOString().slice(0, 10);
      }
    }

    const summary =
      description.length > 210 ? `${description.slice(0, 207).trimEnd()}…` : description;

    items.push({
      reference,
      type,
      title,
      date: isoDate,
      summary,
      link: link || 'https://www.cert.ssi.gouv.fr/',
    });
  }

  return items;
}

async function syncCertFr() {
  try {
    const res = await fetch(CERT_FR_RSS, {
      headers: { 'User-Agent': 'CyprienCAV-Portfolio-Sync/3.0 (+https://cypriencav.github.io/portfolio/)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseCertFrRss(xml);
    if (items.length === 0) throw new Error('No RSS items parsed');

    const payload = {
      source: CERT_FR_RSS,
      syncedAt: new Date().toISOString(),
      items,
    };
    await writeFile(resolve(DATA_DIR, 'cert-fr.json'), `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(`[CERT-FR] Synced ${items.length} bulletins.`);
  } catch (err) {
    console.warn(`[CERT-FR] Skipped update (${err.message}). Keeping previous JSON.`);
  }
}

async function syncGitHub() {
  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'CyprienCAV-Portfolio-Sync/3.0',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API HTTP ${userRes.status}/${reposRes.status}`);
    }

    const user = await userRes.json();
    const repos = (await reposRes.json()).filter((r) => !r.private);

    const langCounts = new Map();
    let totalStars = 0;
    for (const r of repos) {
      totalStars += r.stargazers_count || 0;
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
      }
    }

    const totalLangRepos = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
    const languages = [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalLangRepos) * 100),
      }));

    const recentRepos = repos.slice(0, 4).map((r) => ({
      name: r.name,
      description: r.description || '',
      language: r.language || 'Code',
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      updatedAt: r.updated_at,
      url: r.html_url,
    }));

    const payload = {
      username: user.login || GITHUB_USER,
      profileUrl: user.html_url || `https://github.com/${GITHUB_USER}`,
      syncedAt: new Date().toISOString(),
      publicRepos: user.public_repos ?? repos.length,
      followers: user.followers ?? 0,
      totalStars,
      languages,
      recentRepos,
    };

    await writeFile(resolve(DATA_DIR, 'github-stats.json'), `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(`[GitHub] Synced ${payload.publicRepos} public repos for ${payload.username}.`);
  } catch (err) {
    console.warn(`[GitHub] Skipped update (${err.message}). Keeping previous JSON.`);
  }
}

await mkdir(DATA_DIR, { recursive: true });
await Promise.all([syncCertFr(), syncGitHub()]);
