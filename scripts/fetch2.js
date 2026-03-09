const https = require('https');

https.get('https://www.rejuvenateskinexperts.co.uk', { headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
  console.log('Status:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  var d = '';
  res.on('data', function(c) { d += c; });
  res.on('end', function() {
    console.log('Body length:', d.length);
    console.log('First 500 chars:', d.substring(0, 500));
  });
}).on('error', function(e) { console.log('Error:', e.message); });
