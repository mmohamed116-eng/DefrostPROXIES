// server.js
const express = require('express');
const fetch = require('node-fetch');
const app = express();

const PORT = 3000;

// List of proxies (for illustration; actual routing requires advanced setup)
const proxies = [
  "172.67.168.70",
  "104.21.49.97",
  "172.67.161.154",
  "172.67.181.121",
  "151.101.129.140",
  "104.21.35.240",
  "67.220.228.202",
  "172.67.202.78",
  "104.21.76.240",
  "172.67.181.17",
  // ... include all proxies from your list here
];

// Basic endpoint to serve static files (your index.html)
app.use(express.static('.'));

app.get('/proxy', async (req, res) => {
  const { proxy, url } = req.query;
  if (!proxy || !url) {
    return res.status(400).send('Missing proxy or url');
  }

  // For true proxying through your proxy IPs, you need proxy support in fetch or HTTP library
  // Here, for demo, fetch directly
  try {
    const response = await fetch(url);
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('text/html')) {
      const html = await response.text();

      // Basic URL rewriting in HTML (optional for advanced features)
      // For simplicity, just serve as-is
      res.set('Content-Type', 'text/html');
      res.send(html);
    } else {
      // Serve non-HTML content directly
      const buffer = await response.buffer();
      res.set('Content-Type', contentType || 'application/octet-stream');
      res.send(buffer);
    }
  } catch (err) {
    res.status(500).send('Error fetching URL');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
