const https = require('https');

const pages = [
  'https://www.rejuvenateskinexperts.co.uk',
  'https://www.rejuvenateskinexperts.co.uk/pages/meet-the-team',
  'https://www.rejuvenateskinexperts.co.uk/collections/skincare',
  'https://www.rejuvenateskinexperts.co.uk/blogs/news',
];

function fetchPage(url, cb) {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
    if (res.statusCode === 301 || res.statusCode === 302) {
      return fetchPage(res.headers.location, cb);
    }
    var d = '';
    res.on('data', function(c) { d += c; });
    res.on('end', function() { cb(null, d); });
    res.on('error', cb);
  }).on('error', cb);
}

var allUrls = {};
var done = 0;

pages.forEach(function(page) {
  fetchPage(page, function(err, html) {
    done++;
    if (!err) {
      var m = html.match(/https:\/\/cdn\.shopify\.com\/s\/files\/[a-zA-Z0-9\/._\-?=&%]+/g) || [];
      m.forEach(function(u) {
        var clean = u.split('?')[0];
        allUrls[clean] = 1;
      });
      console.log('Page: ' + page + ' - found ' + m.length);
    }
    if (done === pages.length) {
      console.log('\n=== IMAGE URLs ===');
      Object.keys(allUrls).forEach(function(u) { console.log(u); });
    }
  });
});
