const https = require('https');

https.get('https://www.rejuvenateskinexperts.co.uk', { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
  var d = '';
  res.on('data', function(c) { d += c; });
  res.on('end', function() {
    // Find the full CDN path with store ID
    var storePattern = /\/\/cdn\.shopify\.com\/s\/files\/1\/(\d+)\/(\d+)\/files\//g;
    var storeMatch = storePattern.exec(d);
    if (storeMatch) {
      console.log('CDN base:', 'https://cdn.shopify.com/s/files/1/' + storeMatch[1] + '/' + storeMatch[2] + '/files/');
    }

    // Try a broader pattern - find full URLs including srcset with file paths
    var fullPattern = /cdn\.shopify\.com\/s\/files\/1\/[0-9]+\/[0-9]+\/files\/[^\s"'<>?#]+/gi;
    var fullMatches = d.match(fullPattern) || [];
    if (fullMatches.length === 0) {
      // Try without store ID path 
      var altPattern = /cdn\.shopify\.com\/s\/files\/[^\s"'<>?#]+\.(jpg|jpeg|png|webp)/gi;
      fullMatches = d.match(altPattern) || [];
    }
    var unique = [...new Set(fullMatches)];
    console.log('\nFull URLs found:', unique.length);
    unique.forEach(function(u) { console.log('https://' + u); });

    // Check what the src of the first real img tag looks like
    var srcPattern = /src="(\/\/cdn\.shopify\.com\/s\/files[^"]+)"/g;
    var srcMatch;
    var count = 0;
    while ((srcMatch = srcPattern.exec(d)) !== null && count < 20) {
      if (srcMatch[1].includes('/files/') && !srcMatch[1].includes('/static/')) {
        console.log('\nReal img src:', srcMatch[1]);
        count++;
      }
    }

    // Show a chunk around "files/" to see full path
    var idx = d.indexOf('files/IMG_0457');
    if (idx > -1) {
      console.log('\nContext around IMG_0457:');
      console.log(d.substring(idx - 80, idx + 120));
    }
  });
});
