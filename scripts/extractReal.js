const https = require('https');

https.get('https://www.rejuvenateskinexperts.co.uk', { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
  var d = '';
  res.on('data', function(c) { d += c; });
  res.on('end', function() {
    // Extract all //cdn.shopify.com/s/files/ image references
    var pattern = /\/\/cdn\.shopify\.com\/s\/files\/[^\s"'<>?#]+\.(jpg|jpeg|png|webp)/gi;
    var matches = d.match(pattern) || [];
    var unique = [...new Set(matches)];
    console.log('Found', unique.length, 'unique images');
    unique.forEach(function(u) { console.log('https:' + u); });

    // Also check for srcset
    var srcsets = d.match(/srcset="([^"]+)"/g) || [];
    console.log('\nSrcset count:', srcsets.length);
    srcsets.slice(0, 3).forEach(function(s) { console.log(s.substring(0, 200)); });

    // Check for any .jpg or .png near files/
    var files = d.match(/files\/[^\s"'<>]+\.(jpg|jpeg|png|webp)/gi) || [];
    console.log('\nfiles/ matches:', files.length);
    files.slice(0, 20).forEach(function(f) { console.log(f); });
  });
});
