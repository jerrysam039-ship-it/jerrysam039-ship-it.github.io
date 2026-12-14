import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const distDir = path.resolve('dist');
const ssrEntryPath = path.resolve('dist-ssr', 'entry-server.js');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const { projects } = await import(pathToFileURL(path.resolve('src', 'data', 'projects.js')).href);
const { experiments } = await import(pathToFileURL(path.resolve('src', 'data', 'experiments.js')).href);
const { articles } = await import(pathToFileURL(path.resolve('src', 'data', 'writing.js')).href);

const routes = [
  '/',
  '/about',
  '/contact',
  '/writing',
  ...articles.map((a) => `/writing/${a.slug}`),
  ...projects.filter((p) => p.weight === 'PRIMARY').map((p) => `/project/${p.slug}`),
  ...experiments.map((e) => `/lab/${e.slug}`),
];

function stripDefaultMeta(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>/i, '')
    .replace(/<meta\s+property="og:(type|url|title|description)"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:(title|description)"[^>]*>/gi, '');
}

for (const route of routes) {
  const { html: appHtml, helmet } = render(route);

  const headTags = [
    helmet?.title?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let pageHtml = stripDefaultMeta(template);
  pageHtml = pageHtml.replace('</head>', `    ${headTags}\n  </head>`);
  pageHtml = pageHtml.replace(/<!--SSR_ROOT_START-->[\s\S]*?<!--SSR_ROOT_END-->/, appHtml);

  const outFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\//, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, 'utf8');
  console.log(`Pre-rendered ${route} -> ${path.relative(process.cwd(), outFile)}`);
}

// Clean up temporary SSR build folder
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} routes successfully.`);
