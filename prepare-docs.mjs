import fs from 'node:fs';
import path from 'node:path';

const BASE = '/LiOS-Open';
const docsSrc = path.resolve(process.env.DOCS_SRC || '../docs');
const assetsSrc = path.resolve(process.env.ASSETS_SRC || '../assets');
const docsDest = path.resolve('src/content/docs');
const publicDest = path.resolve('public');

if (!fs.existsSync(docsSrc)) {
  console.error(`DOCS_SRC not found: ${docsSrc}`);
  process.exit(1);
}

// Extract raster JPEG from favicon.svg if embedded (browsers block data: URIs inside SVG favicons)
const faviconSrc = path.join(assetsSrc, 'favicon', 'favicon.svg');
if (fs.existsSync(faviconSrc)) {
  fs.mkdirSync(publicDest, { recursive: true });
  const svgContent = fs.readFileSync(faviconSrc, 'utf8');
  const jpegMatch = svgContent.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  if (jpegMatch) {
    fs.writeFileSync(path.join(publicDest, 'favicon.jpg'), Buffer.from(jpegMatch[1], 'base64'));
    console.log(`Extracted favicon.jpg from ${faviconSrc}`);
  } else {
    fs.copyFileSync(faviconSrc, path.join(publicDest, 'favicon.svg'));
    console.log(`Copied favicon.svg from ${faviconSrc}`);
  }
}

fs.rmSync(docsDest, { recursive: true, force: true });
fs.mkdirSync(docsDest, { recursive: true });

function deriveTitle(content, relPath) {
  const match = content.match(/^#\s+(.+)$/m);
  if (match) {
    return match[1].replace(/[`*_]/g, '').trim();
  }
  const base = path.basename(relPath, '.md');
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function rewriteMdLinks(content, relPath) {
  const currentDir = path.posix.dirname(relPath.replace(/\\/g, '/'));
  return content.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (full, text, target) => {
    if (/^(https?:|mailto:|#)/i.test(target)) return full;
    const [rawPath, hash] = target.split('#');
    if (!rawPath || !rawPath.endsWith('.md')) return full;

    const resolved = path.posix.normalize(
      currentDir === '.' ? rawPath : path.posix.join(currentDir, rawPath)
    );
    if (resolved.startsWith('..')) return full;

    let slug = resolved.replace(/\.md$/i, '').toLowerCase();
    if (slug === 'getting-started' || slug === 'index') {
      slug = '';
    } else {
      slug = `${slug}/`;
    }
    const anchor = hash ? `#${hash.toLowerCase()}` : '';
    return `[${text}](${BASE}/${slug}${anchor})`;
  });
}

function processDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const srcPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      processDir(srcPath);
      continue;
    }
    const relPath = path.relative(docsSrc, srcPath);
    const destRel = relPath === 'getting-started.md' ? 'index.md' : relPath;
    const destPath = path.join(docsDest, destRel);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });

    if (!entry.name.endsWith('.md')) {
      fs.copyFileSync(srcPath, destPath);
      continue;
    }

    let content = fs.readFileSync(srcPath, 'utf8');
    content = rewriteMdLinks(content, relPath);
    content = content.replace(/^```([A-Za-z]+)/gm, (_, lang) => '```' + lang.toLowerCase());

    if (!content.startsWith('---\n') && !content.startsWith('---\r\n')) {
      const title = deriveTitle(content, relPath).replace(/"/g, '\\"');
      content = `---\ntitle: "${title}"\n---\n\n${content}`;
    }

    fs.writeFileSync(destPath, content, 'utf8');
  }
}

processDir(docsSrc);
console.log(`Prepared Starlight docs from ${docsSrc} -> ${docsDest}`);
