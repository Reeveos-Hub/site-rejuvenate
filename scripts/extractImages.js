const https = require('https');

const pages = [
  'https://www.rejuvenateskinexperts.co.uk',
  'https://www.rejuvenateskinexperts.co.uk/pages/meet-the-team',
  'https://www.rejuvenateskinexperts.co.uk/collections/skincare',
  'https://www.rejuvenateskinexperts.co.uk/blogs/news',
  'https://www.rejuvenateskinexperts.co.uk/pages/results',
];

function fetchPage(url, cb) {
  const opts = { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } };
  https.get(url, opts, function(res) {
    if ((res.statusCode === 301 || res.statusCode === 302) && res.headers.location) {
      return fetchPage(res.headers.location, cb);
    }
    var d = '';
    res.on('data', function(c) { d += c; });
    res.on('end', function() { cb(null, d); });
    res.on('error', cb);
  }).on('error', function(e) { cb(e); });
}

var allUrls = {};
var done = 0;

pages.forEach(function(page) {
  fetchPage(page, function(err, html) {
    done++;
    if (!err && html) {
      // Match Shopify CDN image patterns
      var pattern = /https:\/\/cdn\.shopify\.com\/s\/files\/[a-zA-Z0-9\/._\-]+\.(jpg|jpeg|png|webp|gif)/g;
      var m = html.match(pattern) || [];
      m.forEach(function(u) { allUrls[u] = 1; });
      
      // Also match srcset patterns
      var srcPattern = /\/\/cdn\.shopify\.com\/s\/files\/[a-zA-Z0-9\/._\-]+\.(jpg|jpeg|png|webp)/g;
      var s = html.match(srcPattern) || [];
      s.forEach(function(u) { allUrls['https:' + u] = 1; });

      console.log('Page: ' + page + ' - found ' + (m.length + s.length) + ' images');
    } else if (err) {
      console.log('Error on ' + page + ': ' + err.message);
    }
    
    if (done === pages.length) {
      var urls = Object.keys(allUrls);
      console.log('\n=== TOTAL: ' + urls.length + ' unique images ===');
      urls.forEach(function(u) { console.log(u); });
    }
  });
});
