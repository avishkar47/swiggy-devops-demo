const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Swiggy DevOps Pipeline is Running!</h1><p>Deployed by Jenkins + SonarQube + Trivy + Docker</p>');
}).listen(3000, () => console.log('Server running on port 3000'));
