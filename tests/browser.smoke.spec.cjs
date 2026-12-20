const { test, expect } = require('@playwright/test');
const { resolve } = require('node:path');
const labs = require('../catalog.json');

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/zh.html', ['zh.html', 'text/html']],
  ['/directory.js', ['directory.js', 'application/javascript']],
  ['/directory.css', ['directory.css', 'text/css']],
]);

for (const [url, valuationLabel] of [['/', 'Valuation'], ['/zh.html', '估值']]) {
  test('local directory renders and filters ' + url, async ({ page }) => {
    await page.route('https://catalog.test/**', async route => {
      const asset = assets.get(new URL(route.request().url()).pathname);
      if (!asset) return route.fulfill({ status: 404, body: '' });
      const [file, contentType] = asset;
      return route.fulfill({ path: resolve(__dirname, '..', file), contentType });
    });
    await page.goto('https://catalog.test' + url);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('article:visible')).toHaveCount(labs.length);
    await page.getByRole('button', { name: valuationLabel, exact: true }).click();
    await expect(page.locator('article:visible h3')).toHaveText(labs.filter(lab => lab.category === 'Valuation').map(lab => lab.name));
  });
}

// Expectations come from the documented synthetic fixtures, not market data.
// No broker, paid API, custom strategy, or native verification is exercised.
const series = async (page, rows) => {
  await expect(page.locator('#rows tr')).toHaveCount(rows);
  return page.locator('#rows tr').evaluateAll(trs => trs.map(tr => [...tr.cells].map(td => Number(td.textContent))));
};

const scenarios = {
  'tradingagents-rattle': async page => {
    await expect(page.locator('#gain')).toHaveText('+5.00%');
    await expect(page.locator('#loss')).toHaveText('−20.00%');
  },
  'ai-hedge-fund-rattle': async page => {
    await expect(page.locator('#rows tr').last().locator('td').nth(2)).toHaveText('$103,000.00');
  },
  'trading-r1-rattle': async page => {
    await expect(page.locator('#big')).toHaveText('$142.15M');
  },
  'qlib-rattle': async page => {
    for (const [, ranked, equalWeight] of await series(page, 12)) expect(ranked).toBe(equalWeight);
  },
  'openbb-rattle': async page => {
    const rows = await series(page, 12);
    expect(rows[2]).toEqual([3, 36, 0]);
  },
  'mirofish-rattle': async page => {
    const rows = await series(page, 31);
    expect(rows[30]).toEqual([30, 12, 12]);
  },
  'freqtrade-rattle': async page => {
    // Check the first, pre-signal row of the shipped fixture, not strategy performance.
    const rows = await series(page, 32);
    expect(rows[0]).toEqual([1, 100, 100]);
  },
  'daily-stock-analysis-rattle': async page => {
    const rows = await series(page, 30);
    expect(rows[0]).toEqual([1, 100, 100]);
  },
};

const queries = {
  'qlib-rattle': '?x0=3&x1=6',
  'openbb-rattle': '?x0=0&x1=36',
  'mirofish-rattle': '?x0=12&x1=0',
};

test('each catalog lab has a browser assertion', () => {
  expect(Object.keys(scenarios).sort()).toEqual(labs.map(lab => lab.slug).sort());
});

for (const lab of labs) {
  test('published WebAssembly lab: ' + lab.name, async ({ page }) => {
    const url = 'https://henryzhangpku.github.io/' + (lab.demo ?? lab.slug) + '/';
    // Start listening before navigation. These checks should fail if the Wasm is absent,
    // even if static headings and controls still render.
    const [wasm, document] = await Promise.all([
      page.waitForResponse(response => response.url().startsWith(url) && new URL(response.url()).pathname.endsWith('.wasm')),
      page.goto(url + (queries[lab.slug] ?? ''), { waitUntil: 'domcontentloaded' }),
    ]);
    expect(document?.ok()).toBe(true);
    expect(wasm.ok()).toBe(true);
    await expect(page.locator('h1')).toBeVisible();
    await scenarios[lab.slug](page);
  });
}
