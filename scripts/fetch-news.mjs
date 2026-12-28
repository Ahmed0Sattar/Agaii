#!/usr/bin/env node
// Agaii Automated Daily Psychology & Psychiatry Research Wire Fetcher
// Zero external dependencies (Node 20+ native fetch).
// Fetches freshly published peer-reviewed psychiatry & psychology research from Europe PMC
// and the NIMH news feed. Press-release sites are left out: their headlines often promise cures.
// classifies by specialty & evidence tier, and merges into news-feed.json.

import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '..', 'news-feed.json');

const CATEGORY_RULES = [
  { cat: 'sleep', tool: 'night.html', re: /\b(sleep|insomnia|circadian|melatonin|dream|nightmare|apnoea|apnea|bedtime|cbt-i)\b/i },
  { cat: 'psychiatry', tool: 'visit.html', re: /\b(antidepressant|ssri|snri|psychiatr|antipsychotic|bipolar|schizophren|lithium|medication|pharmacolog|esketamine|tms|ect|dsm|icd-11)\b/i },
  { cat: 'anxiety', tool: 'thought.html', re: /\b(anxiety|panic|ocd|obsessive|compulsive|phobia|ptsd|trauma|stress|worry|rumination|cortisol|gad)\b/i },
  { cat: 'therapy', tool: 'course.html', re: /\b(cbt|cognitive behav|psychotherap|mindfulness|act therapy|dbt|exposure therapy|counseling|counselling|intervention|behavioral activation)\b/i },
  { cat: 'youth', tool: 'study.html', re: /\b(adolescen|youth|teen|child|parent|school|student|family|social media|screen time|postnatal|perinatal)\b/i },
  { cat: 'brain', tool: 'lab.html', re: /\b(neuro|brain|fmri|dopamine|serotonin|memory|attention|adhd|autism|cognition|dementia|plasticity|prefrontal|amygdala)\b/i }
];

// Not shown automatically: corrections, and subjects that need careful words and a phone number beside them
const SKIP = /^(correction|corrigendum|erratum|retraction|expression of concern|reply|editorial|comment|authors?['’] reply|in memoriam|obituary|issue information|table of contents)|[-–—:]\s*(authors?['’] )?reply$|\b(suicid\w*|self-?harm\w*|self-?injur\w*|overdos\w*|euthanasia|assisted dying|paraquat|pesticide\w*|poison\w*|lethal\w*|hanging|firearm\w*|abortion\w*|homicid\w*|rape|sexual (abuse|assault|violence)|anorexi\w*|bulimi\w*)\b/i;
const MAX_AGE_DAYS = 60;

function classify(text) {
  for (const r of CATEGORY_RULES) {
    if (r.re.test(text)) return { cat: r.cat, tool: r.tool };
  }
  return { cat: 'psychiatry', tool: 'daily.html' };
}

function scoreEvidence(title = '', pubType = '', journal = '') {
  const hay = `${title} ${pubType} ${journal}`.toLowerCase();
  if (/\b(meta-analysis|systematic review|cochrane|clinical practice guideline|practice guideline|umbrella review|world health organization|nice guideline)\b/.test(hay)) {
    return { tier: 1, studyType: 'Meta-Analysis / Guideline' };
  }
  if (/\b(randomized|randomised|clinical trial|rct|placebo-controlled|double-blind)\b/.test(hay)) {
    return { tier: 2, studyType: 'Randomized Controlled Trial' };
  }
  if (/\b(cohort|longitudinal|neuroimaging|fmri|population-based|cross-sectional|prospective|observational|registry)\b/.test(hay)) {
    return { tier: 3, studyType: 'Clinical / Cohort Study' };
  }
  return { tier: 3, studyType: 'Peer-Reviewed Research' };
}

function cleanText(s = '') {
  return String(s)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchEuropePMC() {
  const journals = [
    'JOURNAL:"Lancet Psychiatry"',
    'JOURNAL:"JAMA Psychiatry"',
    'JOURNAL:"World Psychiatry"',
    'JOURNAL:"Nat Ment Health"',
    'JOURNAL:"Am J Psychiatry"',
    'JOURNAL:"Psychol Med"',
    'JOURNAL:"Sleep"',
    'JOURNAL:"Clin Psychol Rev"',
    'JOURNAL:"Behav Res Ther"'
  ].join(' OR ');

  const q = `(${journals}) AND SRC:MED`;
  const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(q)}&resultType=lite&sort=${encodeURIComponent('P_PDATE_D desc')}&pageSize=60&format=json`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'AgaiiDailyNewsBot/1.0 (+https://ahmed0sattar.github.io/Agaii/)' },
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error(`Europe PMC HTTP ${res.status}`);
  const json = await res.json();
  const list = json?.resultList?.result || [];
  return list
    .filter(item => item?.title && item.title.length > 18)
    .map(item => {
      const title = cleanText(item.title).replace(/\.$/, '');
      const journal = cleanText(item.journalTitle || 'Peer-Reviewed Journal');
      const pubDate = item.firstPublicationDate || `${item.pubYear || new Date().getUTCFullYear()}-01-01`;
      const { cat, tool } = classify(`${title} ${journal}`);
      const { tier, studyType } = scoreEvidence(title, item.pubType || '', journal);
      const urlLink = item.doi
        ? `https://doi.org/${encodeURIComponent(item.doi)}`
        : item.pmid
          ? `https://pubmed.ncbi.nlm.nih.gov/${item.pmid}/`
          : `https://europepmc.org/article/${item.source || 'MED'}/${item.id}`;
      return {
        id: `epmc-${item.pmid || item.id || title.slice(0, 24).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        date: String(pubDate).slice(0, 10),
        cat,
        tier,
        studyType,
        source: journal,
        url: urlLink,
        tool,
        title: { en: title },
        summary: {
          en: `${studyType} published in ${journal}${item.authorString ? ` (${cleanText(item.authorString).split(',')[0]} et al.)` : ''}. Tap to read the original peer-reviewed record.`
        },
        live: true
      };
    });
}

function parseRssItems(xml, sourceLabel, defaultTier = 4) {
  const items = [];
  const matches = xml.matchAll(/<item\b[\s\S]*?<\/item>/gi);
  for (const m of matches) {
    const block = m[0];
    const title = cleanText((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = cleanText((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const desc = cleanText((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
    const pubRaw = cleanText((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    if (!title || !link) continue;
    const d = pubRaw ? new Date(pubRaw) : new Date();
    const date = Number.isNaN(d.getTime()) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
    const { cat, tool } = classify(`${title} ${desc}`);
    const ev = scoreEvidence(`${title} ${desc}`, '', sourceLabel);
    items.push({
      id: `rss-${link.replace(/[^a-z0-9]/gi, '').slice(-20).toLowerCase()}`,
      date,
      cat,
      tier: Math.max(ev.tier, defaultTier === 4 ? 3 : ev.tier),
      studyType: defaultTier === 2 ? 'Clinical / Agency Update' : ev.studyType,
      source: sourceLabel,
      url: link,
      tool,
      title: { en: title },
      summary: { en: desc.slice(0, 240) + (desc.length > 240 ? '…' : '') },
      live: true
    });
    if (items.length >= 10) break;
  }
  return items;
}

async function fetchRss(url, sourceLabel, defaultTier) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'AgaiiDailyNewsBot/1.0 (+https://ahmed0sattar.github.io/Agaii/)' },
    signal: AbortSignal.timeout(12000)
  });
  if (!res.ok) throw new Error(`${sourceLabel} HTTP ${res.status}`);
  const xml = await res.text();
  return parseRssItems(xml, sourceLabel, defaultTier);
}

async function main() {
  let existing = { updatedAt: '', sources: [], items: [] };
  if (existsSync(OUT_FILE)) {
    try {
      existing = JSON.parse(await readFile(OUT_FILE, 'utf8'));
    } catch {}
  }

  const results = await Promise.allSettled([
    fetchEuropePMC(),
    fetchRss('https://www.nimh.nih.gov/site-info/index-rss.xml', 'NIMH · NIH Mental Health', 2)
  ]);

  const fresh = [];
  const activeSources = [];
  const labels = ['Europe PMC (Top Psychiatry Journals)', 'NIMH (NIH)'];
  results.forEach((r, idx) => {
    if (r.status === 'fulfilled' && Array.isArray(r.value) && r.value.length) {
      fresh.push(...r.value);
      activeSources.push(labels[idx]);
    } else if (r.status === 'rejected') {
      console.warn(`[warn] ${labels[idx]} skipped: ${r.reason?.message || r.reason}`);
    }
  });

  const today = new Date().toISOString().slice(0, 10), oldest = new Date(Date.now() - MAX_AGE_DAYS * 864e5).toISOString().slice(0, 10);
  const wanted = it => !SKIP.test(it.title.en) && !SKIP.test(it.summary.en) && it.date >= oldest && it.date <= today && /^https:\/\//.test(it.url);
  fresh.splice(0, fresh.length, ...fresh.filter(wanted));

  if (!fresh.length) {
    console.log('No new remote items fetched; preserving existing news-feed.json.');
    return;
  }

  // Preserve curated trilingual flagship items (live !== true) while rotating fresh live studies on top
  const curated = (existing.items || []).filter(it => !it.live);
  const seen = new Set();
  const merged = [];

  for (const it of [...fresh, ...curated]) {
    const key = (it.title?.en || it.id || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 64);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(it);
  }

  // Sort newest first, keeping up to 36 items
  // Agaii's own stories in three languages stay first; at most 14 journal headlines follow, strongest evidence first
  const own = merged.filter(it => !it.live);
  const live = merged.filter(it => it.live).sort((a, b) => a.tier - b.tier || b.date.localeCompare(a.date)).slice(0, 14);
  const payload = {
    updatedAt: new Date().toISOString(),
    sources: activeSources,
    items: [...own, ...live]
  };

  await writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Updated news-feed.json with ${payload.items.length} items (${fresh.length} fresh).`);
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
