const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const labs = require('../catalog.json');
const root = path.resolve(__dirname, '..');

test('catalog uses unique source slugs and bilingual lab descriptions', () => {
  assert.ok(labs.length);
  assert.equal(new Set(labs.map(lab => lab.slug)).size, labs.length);
  assert.equal(new Set(labs.map(lab => lab.demo ?? lab.slug)).size, labs.length);
  for (const lab of labs) {
    assert.match(lab.slug, /^[a-z0-9-]+$/);
    assert.match(lab.demo ?? lab.slug, /^[a-z0-9-]+$/);
    for (const key of ['name', 'category', 'upstream', 'en', 'zh']) assert.ok(lab[key]?.trim(), lab.slug + ' missing ' + key);
  }
});

test('the checked-in README and both locales match a clean build', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'rattle-catalog-'));
  try {
    for (const file of ['catalog.json', 'build.cjs']) fs.copyFileSync(path.join(root, file), path.join(temp, file));
    execFileSync(process.execPath, ['build.cjs'], { cwd: temp });
    for (const file of ['README.md', 'index.html', 'zh.html']) {
      assert.equal(fs.readFileSync(path.join(temp, file), 'utf8'), fs.readFileSync(path.join(root, file), 'utf8'),
        file + ' is stale; regenerate it with node build.cjs');
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
