import { cp, mkdir } from 'node:fs/promises';

const files = ['index.html', 'booking.html', 'app.js', 'style.css', 'compass.svg', 'img', 'CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml'];
await mkdir('dist', { recursive: true });
for (const file of files) {
  await cp(file, 'dist/' + file, { recursive: true });
}
