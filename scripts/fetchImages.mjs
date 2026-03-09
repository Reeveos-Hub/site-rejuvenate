import https from 'https';

const pages = [
  'https://www.rejuvenateskinexperts.co.uk',
  'https://www.rejuvenateskinexperts.co.uk/pages/meet-the-team',
  'https://www.rejuvenateskinexperts.co.uk/collections/all',
  'https://www.rejuvenateskinexperts.co.uk/blogs/news',
];

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return fetchPage(res.headers.location).then(resolve).catch(reject);
      }
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve(d));
      res.on('error', reject);
    }).on('error', reject);
  });
}

const allUrls = new Set();

for (const page of pages) {
  try {
    const html = await fetchPage(page);
    const matches = html.match(/https:\/\/cdn\.shopify\.com\/s\/files\/[^\s"'<>]+/g) || [];
    matches.forEach(u => allUrls.add(u.split('?')[0]));
    console.log(`${page}: found ${matches.length} images`);
  } catch (e) {
    console.log(`${page}: error - ${e.message}`);
  }
}

console.log('\n=== ALL IMAGE URLs ===');
[...allUrls].forEach(u => console.log(u));
