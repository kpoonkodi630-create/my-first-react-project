import https from 'https';
import fs from 'fs';
import path from 'path';

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'KidsSchoolApp/1.0 (test@example.com)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function searchCommons(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|size|extmetadata`;
  try {
    const res = await fetchJson(url);
    if (!res.query || !res.query.pages) return [];
    return Object.values(res.query.pages).map(p => {
      const info = p.imageinfo ? p.imageinfo[0] : {};
      return {
        title: p.title,
        url: info.url,
        thumburl: info.thumburl,
        width: info.width,
        height: info.height,
        desc: info.extmetadata?.ImageDescription?.value || ''
      };
    }).filter(img => img.url && (img.url.endsWith('.jpg') || img.url.endsWith('.jpeg') || img.url.endsWith('.png')));
  } catch (err) {
    console.error('Search error for:', query, err.message);
    return [];
  }
}

async function main() {
  const queries = [
    'Pre-pimary school in India',
    'Anganwadi pre school',
    'Anganwadi children playing',
    'Indian children playing',
    'kindergarten India children',
    'Indian preschool',
    'Indian child playing blocks',
    'Indian school library children'
  ];

  for (const q of queries) {
    console.log(`=== Query: ${q} ===`);
    const results = await searchCommons(q);
    results.forEach(r => {
      console.log(`- Title: ${r.title}`);
      console.log(`  URL: ${r.url}`);
      console.log(`  Size: ${r.width}x${r.height}`);
      console.log(`  Desc: ${r.desc.replace(/<[^>]+>/g, '').slice(0, 100)}...`);
    });
  }
}

main();
