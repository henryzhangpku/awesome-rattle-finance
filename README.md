# Awesome Rattle Finance

[![Awesome Rattle Finance · Browser labs, libraries and guides](assets/cover.png)](https://henryzhangpku.github.io/awesome-rattle-finance/)

A curated collection of quantitative finance projects using [Anthropic’s Rattle](https://github.com/anthropics/rattle). Try a browser experiment, inspect its calculations, or explore financial libraries written in Rattle.

[**Explore the interactive directory →**](https://henryzhangpku.github.io/awesome-rattle-finance/) · [简体中文](https://henryzhangpku.github.io/awesome-rattle-finance/zh.html) · [Community libraries](#community-libraries) · [Suggest a project](CONTRIBUTING.md)

## Browser labs

No signup, installation or API key. Start with [two paths that both gain 5%](https://henryzhangpku.github.io/tradingagents-rattle-demo/) and compare their drawdowns.

| Lab | Experiment | Code and credit |
| --- | --- | --- |
| [**TradingAgents ↗**](https://henryzhangpku.github.io/tradingagents-rattle-demo/) | How can a 5% gain hide a 20% drawdown? Change one close or paste your own price series. | [Source](https://github.com/henryzhangpku/tradingagents-rattle) · [Upstream](https://github.com/TauricResearch/TradingAgents) |
| [**AI Hedge Fund ↗**](https://henryzhangpku.github.io/ai-hedge-fund-rattle-demo/) | Replay five simulated analysts’ decisions. Compare four strategies, then change the position cap or trading costs. | [Source](https://github.com/henryzhangpku/ai-hedge-fund-rattle) · [Upstream](https://github.com/virattt/ai-hedge-fund) |
| [**Trading-R1 ↗**](https://henryzhangpku.github.io/trading-r1-rattle-demo/) | Change a discount rate, read a DCF sensitivity table and see which assumptions drive the valuation. | [Source](https://github.com/henryzhangpku/trading-r1-rattle) · [Upstream](https://github.com/TauricResearch/Trading-R1) |
| [**Qlib ↗**](https://henryzhangpku.github.io/qlib-rattle/) | Rank six fictional stocks by momentum. Does holding just the top two beat an equal-weight basket? | [Source](https://github.com/henryzhangpku/qlib-rattle) · [Upstream](https://github.com/microsoft/qlib) |
| [**OpenBB ↗**](https://henryzhangpku.github.io/openbb-rattle/) | Model twelve quarters of sales and operating costs. Find the gross margin that turns a loss into a profit. | [Source](https://github.com/henryzhangpku/openbb-rattle) · [Upstream](https://github.com/openbq-org/OpenBB) |
| [**MiroFish ↗**](https://henryzhangpku.github.io/mirofish-rattle/) | Seed a rumor among 100 simulated investors. See when peer influence spreads it beyond the first group. | [Source](https://github.com/henryzhangpku/mirofish-rattle) · [Upstream](https://github.com/666ghj/MiroFish) |
| [**Freqtrade ↗**](https://henryzhangpku.github.io/freqtrade-rattle/) | Replay a moving-average strategy twice. Change the fee per trade and measure how much of the gain survives. | [Source](https://github.com/henryzhangpku/freqtrade-rattle) · [Upstream](https://github.com/freqtrade/freqtrade) |
| [**Daily Stock Analysis ↗**](https://henryzhangpku.github.io/daily-stock-analysis-rattle/) | Shock the price on day 12. Compare short and long exponential moving averages as the price recovers. | [Source](https://github.com/henryzhangpku/daily-stock-analysis-rattle) · [Upstream](https://github.com/ZhuLinsen/daily_stock_analysis) |

The first three projects adapt selected upstream workflows. The next five are independent, focused experiments inspired by the linked projects. The demos run Rust-compatible logic compiled to WebAssembly. They use fictional examples, scripted or recorded decisions where applicable, and no live trading. No browser demo claims native Rattle verification.

## Community libraries

- [dalangdalang934/rattle-finance](https://github.com/dalangdalang934/rattle-finance) — Fixed-point arithmetic for fees, cost basis, profit and drawdown.
- [apenugon/rattle-fin](https://github.com/apenugon/rattle-fin) — Money allocation, double-entry ledgers and settlement with AnTT proofs.
- [dabeeruhlaq12-cell/rattle-sheets](https://github.com/dabeeruhlaq12-cell/rattle-sheets) — Spreadsheet formulas and incremental recalculation for agent workflows.

These projects are maintained independently. Check each repository for proof scope, toolchain requirements and licensing.

## Rattle guides and directories

- [Language and compiler](https://github.com/anthropics/rattle)
- [Rattle programming guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)
- [Rust dialect reference](https://github.com/anthropics/rattle/tree/main/rattle/tests/dialect)
- [What verification covers](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md)
- [Awesome Rattle](https://github.com/freakynit/awesome-rattle)
- [Rattle Index](https://github.com/safdafang/rattle-index)
- [Maraca package manager and registry (maraca.dev)](https://github.com/apenugon/maraca)

## Contribute

[Read the selection criteria](CONTRIBUTING.md) and [suggest a project](https://github.com/henryzhangpku/awesome-rattle-finance/issues/new). To regenerate the bilingual site and this README, edit [catalog.json](catalog.json) or [build.cjs](build.cjs), then run `node build.cjs`.

Curated by [Henry Zhang](https://github.com/henryzhangpku). Independent of Anthropic and the upstream teams. The directory uses [Apache 2.0](LICENSE). Linked projects and bundled fonts retain their own licenses.
