const https = require('https');

https.get('https://www.rejuvenateskinexperts.co.uk', { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
  var d = '';
  res.on('data', function(c) { d += c; });
  res.on('end', function() {
    // Look for any image references
    var imgTags = d.match(/<img[^>]+>/g) || [];
    console.log('IMG tags found:', imgTags.length);
    imgTags.slice(0, 5).forEach(function(t) { console.log(t.substring(0, 200)); });
    
    // Look for data-src or lazy load patterns
    var dataSrc = d.match(/data-src="([^"]+)"/g) || [];
    console.log('\ndata-src found:', dataSrc.length);
    dataSrc.slice(0, 10).forEach(function(t) { console.log(t); });
    
    // Look for shopify CDN references in any format
    var shopify = d.match(/shopify[^"'\s<>]{5,80}/g) || [];
    console.log('\nShopify refs:', shopify.length);
    shopify.slice(0, 10).forEach(function(t) { console.log(t); });
    
    // Look for background images
    var bg = d.match(/background[^;"]{5,150}jpg[^;"]{0,50}/g) || [];
    console.log('\nBG images:', bg.length);
    bg.slice(0, 5).forEach(function(t) { console.log(t); });
  });
});
