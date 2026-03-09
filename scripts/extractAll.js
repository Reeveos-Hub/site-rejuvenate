const https = require('https');

const pages = [
  'https://www.rejuvenateskinexperts.co.uk',
  'https://www.rejuvenateskinexperts.co.uk/pages/meet-the-team',
  'https://www.rejuvenateskinexperts.co.uk/blogs/news',
  'https://www.rejuvenateskinexperts.co.uk/collections/skincare',
  'https://www.rejuvenateskinexperts.co.uk/pages/training-courses',
];

function fetchPage(url, cb) {
  const opts = { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } };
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

var allFiles = {};
var done = 0;

pages.forEach(function(page) {
  fetchPage(page, function(err, html) {
    done++;
    if (!err && html) {
      // Match /cdn/shop/files/ pattern
      var pattern1 = /\/cdn\/shop\/files\/([^\s"'<>?#]+\.(jpg|jpeg|png|webp))/gi;
      var m;
      while ((m = pattern1.exec(html)) !== null) {
        allFiles[m[1]] = 1;
      }
      // Also match cdn/shop/t/ for theme assets
      var pattern2 = /\/cdn\/shop\/t\/[0-9]+\/assets\/([^\s"'<>?#]+\.(jpg|jpeg|png|webp))/gi;
      while ((m = pattern2.exec(html)) !== null) {
        allFiles['theme_assets/' + m[1]] = 1;
      }
    }
    
    if (done === pages.length) {
      var files = Object.keys(allFiles);
      console.log('Total unique images: ' + files.length);
      files.sort().forEach(function(f) {
        console.log('https://www.rejuvenateskinexperts.co.uk/cdn/shop/files/' + f);
      });
    }
  });
});
