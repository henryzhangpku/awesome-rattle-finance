const fs=require('node:fs');
const labs=require('./catalog.json');
const gh='https://github.com/',owner=gh+'henryzhangpku/',repo=owner+'awesome-rattle-finance',base='https://henryzhangpku.github.io/',hub=base+'awesome-rattle-finance/';
const demo=l=>base+(l.demo||l.slug)+'/';
const projects=[
['dalangdalang934/rattle-finance','Fixed-point arithmetic for fees, cost basis, profit and drawdown.','用定点数计算费用、成本、损益和回撤。'],
['apenugon/rattle-fin','Money allocation, double-entry ledgers and settlement with AnTT proofs.','提供货币分配、复式记账、结算和 AnTT 证明。'],
['dabeeruhlaq12-cell/rattle-sheets','Spreadsheet formulas and incremental recalculation for agent workflows.','为智能体提供电子表格公式和增量重算。']];
const guides=[
['anthropics/rattle','Language and compiler','语言与编译器'],
['anthropics/rattle/blob/main/rattle/docs/GUIDE.md','Rattle programming guide','Rattle 编程指南'],
['anthropics/rattle/tree/main/rattle/tests/dialect','Rust dialect reference','Rust 方言参考'],
['anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md','What verification covers','验证范围和限制'],
['freakynit/awesome-rattle','Awesome Rattle','Awesome Rattle 项目集'],
['safdafang/rattle-index','Rattle Index','Rattle 索引'],
['apenugon/maraca','Maraca package manager and registry (maraca.dev)','Maraca 包管理器与注册表 (maraca.dev)']];
const headings={All:'全部',Risk:'风险',Strategies:'策略',Valuation:'估值',Simulation:'模拟'};
const labels=['All',...new Set(labs.map(l=>l.category))];
const plots=['0,17 20,4 40,32 61,19 79,10','0,28 13,16 26,21 39,8 52,12 65,4 79,9','0,3 14,11 27,18 41,23 55,26 68,28 79,29','0,27 14,4 28,29 42,9 56,21 70,14 79,25','0,32 14,30 28,27 42,23 56,17 69,10 79,3','0,31 18,30 26,28 36,20 46,8 60,5 79,4','0,24 14,14 29,31 45,4 60,28 79,9','0,14 22,10 32,31 43,24 56,13 69,7 79,6'];
for(const cn of [false,true]){
const t=(en,zh)=>cn?zh:en;
const title='Awesome Rattle Finance · '+t('Free quantitative finance labs and libraries','量化金融实验室与开源工具');
const desc=t('Explore financial research with Anthropic’s Rattle. Run free browser demos for backtesting, drawdown and DCF valuation. No installation or API key.','探索 Anthropic Rattle 金融项目，免费体验回测、回撤分析和现金流折现估值。无需安装或 API 密钥。');
const link=hub+(cn?'zh.html':'');
const type=l=>l.demo?t('Workflow adaptation','工作流改编'):t('Independent model','独立模型');
const cards=labs.map((l,i)=>`<article data-category="${l.category}" data-search="${l.upstream} ${l.slug}">
<div class="meta"><small>${String(i+1).padStart(2,'0')} / ${t(l.category,headings[l.category])}</small>
<svg class="icon" aria-hidden="true" viewBox="0 0 80 36"><polyline fill="none" points="${plots[i%plots.length]}" stroke="${['#188675','#bf6439','#5c72bd'][i%3]}" stroke-width="2.5" stroke-linejoin="round"/></svg></div>
<h3>${l.name}</h3><p>${t(l.en,l.zh)}</p><div class="type">${type(l)}</div>
<div class="links"><a href="${demo(l)}" aria-label="${l.name} ${t('browser demo','在线演示')}">${t('Open lab','在线体验')} ↗</a><a href="${owner+l.slug}">${t('Source','源码')}</a><a href="${gh+l.upstream}">${t('Upstream','原项目')}</a></div></article>`).join('\n');
const list=projects.map(([id,en,zh])=>`<li><a href="${gh+id}">${id}</a> — ${t(en,zh)}</li>`).join('');
const schema={'@context':'https://schema.org','@type':'ItemList',name:title,url:link,itemListElement:labs.map((l,i)=>({'@type':'ListItem',position:i+1,name:l.name+' in Rattle',url:demo(l)}))};
fs.writeFileSync(cn?'zh.html':'index.html',`<!doctype html>
<html lang="${cn?'zh-Hans':'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${link}"><link rel="alternate" hreflang="en" href="${hub}"><link rel="alternate" hreflang="zh-Hans" href="${hub}zh.html">
<meta property="og:title" content="${title}"><meta property="og:url" content="${link}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${hub}assets/rattle-labs.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/mark.svg"><link rel="stylesheet" href="directory.css"><script src="directory.js" defer></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body><header><div class="wrap"><nav><a href="${link}"><b>///</b> Rattle Finance</a><div class="meta">
<a href="#libraries">${t('Libraries','工具库')}</a><a href="${cn?'./':'zh.html'}">${t('简体中文','English')}</a><a href="${repo}">GitHub ↗</a></div></nav>
<div class="hero"><div><div class="kicker">${t('Independent project directory','独立项目目录')}</div>
<h1>Awesome Rattle <span>Finance</span></h1><p>${t('Explore risk, backtesting and valuation with','通过')} <a href="${gh}anthropics/rattle">${t('Anthropic’s Rattle','Anthropic 的 Rattle')}</a>${t('. Run the labs in your browser without an account, installation or API key.',' 探索风险分析、回测与估值。浏览器直接运行，无需账号、安装或 API 密钥。')}</p></div>
<div class="art" aria-hidden="true"></div></div></div></header>
<main class="wrap"><div class="row"><h2>${t('Browser labs','在线实验室')}</h2><input type="search" placeholder="${t('Search labs or authors','搜索实验或作者')}" aria-label="${t('Search labs or authors','搜索实验或作者')}"></div>
<div class="filters">${labels.map(k=>`<button data-cat="${k}" aria-pressed="${k==='All'}">${t(k,headings[k])}</button>`).join('')}<span aria-live="polite" class="count"></span></div>
<div class="grid">${cards}</div><p id="empty" hidden>${t('No matches. Clear the search or select All.','未找到匹配项，请清空搜索或选择全部。')}</p>
<div class="notes" id="libraries"><div><h2>${t('Community libraries','社区工具库')}</h2><ul>${list}</ul></div>
<div><h2>${t('Build with Rattle','Rattle 开发指南')}</h2><ul>${guides.map(([id,en,zh])=>`<li><a href="${gh+id}">${t(en,zh)}</a></li>`).join('')}</ul></div></div>
<div class="notes"><div><h2>${t('What runs here?','这些实验如何运行？')}</h2>
<p>${t('The first three labs adapt finance workflows. The other five are original exercises inspired by upstream projects. They run Rust-compatible code compiled to WebAssembly, with simulated inputs and no paid models. These demos carry no formal verification or upstream endorsement.','前三个实验改编自金融研究工作流，其余五个为受原项目启发的独立实验。演示使用 Rust 兼容代码编译为 WebAssembly，采用模拟数据，无需付费模型。演示未经形式化验证，也不代表原项目官方背书。')}</p></div>
<div><h2>${t('Suggest a project','推荐项目')}</h2><p>${t('Know a financial tool written in Rattle? Include its source, a reproducible example and its verification status.','欢迎提交用 Rattle 编写的金融工具，请注明源码、可复现实例和验证状态。')}</p><a href="${repo}/issues/new">${t('Submit a project','提交项目')} ↗</a></div></div></main>
<div class="wrap share"><strong>${t('Share the collection','分享项目集')}</strong>
<a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(t('What can you build with Anthropic’s new language, Rattle? Try eight open-source finance labs running locally in your browser via WebAssembly.','Anthropic 的新语言 Rattle 能做什么？试试这八个通过 WebAssembly 在浏览器本地运行的开源金融实验。'))}&amp;url=${encodeURIComponent(link)}">X ↗</a>
<a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}">LinkedIn ↗</a>
<a href="assets/rattle-labs.png" download>${t('Download image','下载图表')} ↓</a></div>
<footer class="wrap"><span>${t('Curated by','整理者')} <a href="${gh}henryzhangpku">Henry Zhang</a></span><a href="${repo}/blob/main/CONTRIBUTING.md">${t('Selection criteria','收录标准')} ↗</a></footer></body></html>\n`);
}
fs.writeFileSync('README.md',`# Awesome Rattle Finance

[![Awesome Rattle Finance · Browser labs, libraries and guides](assets/cover.png)](${hub})

A curated collection of quantitative finance projects using [Anthropic’s Rattle](${gh}anthropics/rattle). Try a browser experiment, inspect its calculations, or explore financial libraries written in Rattle.

[**Explore the interactive directory →**](${hub}) · [简体中文](${hub}zh.html) · [Community libraries](#community-libraries) · [Suggest a project](CONTRIBUTING.md)

## Browser labs

No signup, installation or API key. Start with [two paths that both gain 5%](${demo(labs[0])}) and compare their drawdowns.

| Lab | Experiment | Code and credit |
| --- | --- | --- |
${labs.map(l=>'| [**'+l.name+' ↗**]('+demo(l)+') | '+l.en+' | [Source]('+owner+l.slug+') · [Upstream]('+gh+l.upstream+') |').join('\n')}

The first three projects adapt selected upstream workflows. The next five are independent, focused experiments inspired by the linked projects. The demos run Rust-compatible logic compiled to WebAssembly. They use fictional examples, scripted or recorded decisions where applicable, and no live trading. No browser demo claims native Rattle verification.

## Community libraries

${projects.map(([id,en])=>'- ['+id+']('+gh+id+') — '+en).join('\n')}

These projects are maintained independently. Check each repository for proof scope, toolchain requirements and licensing.

## Rattle guides and directories

${guides.map(([id,en])=>'- ['+en+']('+gh+id+')').join('\n')}

## Contribute

[Read the selection criteria](CONTRIBUTING.md) and [suggest a project](${repo}/issues/new). To regenerate the bilingual site and this README, edit [catalog.json](catalog.json) or [build.cjs](build.cjs), then run \`node build.cjs\`.

Curated by [Henry Zhang](${gh}henryzhangpku). Independent of Anthropic and the upstream teams. The directory uses [Apache 2.0](LICENSE). Linked projects and bundled fonts retain their own licenses.
`);
