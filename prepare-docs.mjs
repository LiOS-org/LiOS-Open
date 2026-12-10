import fs from 'node:fs';
import path from 'node:path';

const docsSrc = path.resolve(process.env.DOCS_SRC || '../docs');
const docsDest = path.resolve('src/content/docs');

if (!fs.existsSync(docsSrc)) {
  console.error(`DOCS_SRC not found: ${docsSrc}`);
  process.exit(1);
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
    content = content.replace(/getting-started\.md/g, 'index.md');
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
