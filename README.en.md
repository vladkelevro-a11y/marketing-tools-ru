# Marketing Tools RU — Marketing and sales tools by Upakuem.rf

[Русский](README.md) · **English** · [Release notes](https://github.com/vladkelevro-a11y/marketing-tools-ru/releases/tag/v0.3.0) · [MIT](LICENSE)

Which campaign brings in paying customers at a lower cost? How many orders cover the budget? Can the sales team handle the leads? Try a scenario offline or give one of the 17 skills to an AI agent.

**[Download the full toolkit](https://github.com/vladkelevro-a11y/marketing-tools-ru/releases/download/v0.3.0/marketing-tools-ru-0.3.0.zip)** · [Skills only](https://github.com/vladkelevro-a11y/marketing-tools-ru/releases/download/v0.3.0/marketing-skills-ru-0.3.0.zip) · [SHA-256 checksums](https://github.com/vladkelevro-a11y/marketing-tools-ru/releases/download/v0.3.0/SHA256SUMS.txt)

This guide is in English. The browser interface, skill instructions, reports and worked examples are in Russian. Money fields use Russian rubles. The examples use synthetic data.

## Start in a browser

Unzip the full download and open a file below with JavaScript enabled. The tools run locally without a server, an account or an internet connection. The collection includes **15 calculators, 12 practical tools and 17 agent skills**, plus a Python CSV checker.

| File | Use it to | Take away |
|---|---|---|
| `index.html` | Compare acquisition channels, set a cost-per-lead limit or test a discount | A baseline, a second scenario and an export with assumptions |
| `strategy.html` | Work through a customer interview, a marketing plan and sales capacity | A project you can reopen and a text report for the team |
| `practice.html` | Check a product catalog, a voice assistant, a technical PDF or the path to an inquiry | A prioritized action list and ways to verify each fix |

![The Russian channel calculator comparing acquisition costs for two campaigns](docs/preview/channels.png)

## Try a decision in under a minute

Open `index.html`. Both channels cost RUB 90,000. The cost per lead points to channel A. The cost per new paying customer points to B.

| Metric | Channel A | Channel B |
|---|---:|---:|
| Inquiries | 180 | 90 |
| New paying customers | 6 | 12 |
| Cost per lead | RUB 500 | RUB 1,000 |
| Acquisition cost | RUB 15,000 | RUB 7,500 |

Select **Запомнить вариант** (save baseline). Change **Б · новые клиенты** (new customers in B) from 12 to 6. The acquisition costs now match. Compare margin, refunds and the cost of the next customer before increasing spend.

## From interviews to a sales plan

In `strategy.html`, choose **Пример B2B** for the worked example or **Свой проект** for empty inputs. Switching modes preserves both sets of inputs until a reload. Use **Сохранить JSON** to save your project, **Открыть JSON** to reopen it and **Скачать план** to export a text report. Save before switching files.

1. Capture what a buyer actually did. Separate their words from your interpretation of the job they needed to get done.
2. Define two segments and compare your offer with competing products and the buyer’s current process.
3. Decide what evidence supports the proposed positioning. A mock-up can illustrate a workflow. It cannot establish revenue impact.
4. Model up to two paid channels. The forecast feeds the first-order economics and workload calculators. You can override the inputs separately.
5. Check how one fewer sale changes the result and whether the team can handle the backlog.

<details>
<summary>Preview the unit economics worksheet</summary>

![First-order economics, break-even volume and a one-sale sensitivity check](docs/preview/unit-economics.png)

</details>

[Worked example](docs/strategy.md) · [Sales team setup](docs/sales-launch.md) · [Acceptance checklist](docs/sales-acceptance.csv) · [Tool catalog in JSON](catalog.json)

## Use the agent skills

The full project stores each skill in `.agents/skills/<name>/`. The smaller archive uses `skills/<name>/`. Inspect the instructions and scripts first. To use a skill in a Codex project, copy its entire folder into that project’s `.agents/skills/` directory without overwriting existing work. Open the project, check the available skills and invoke the chosen one by name. Other clients may have different import steps.

[Agent Skills specification](https://agentskills.io/specification) · [Codex skills](https://developers.openai.com/codex/skills/) · [Sample tasks](docs/examples.md)

> $marketing-math-ru Compare two channels in the same cohort. Each cost RUB 90,000. A generated 180 leads and six new paying customers. B generated 90 leads and twelve new paying customers. Explain when the conclusion would change.

| Skill | Task |
|---|---|
| [`$marketing-math-ru`](.agents/skills/marketing-math-ru/SKILL.md) | Compare campaign costs and paid outcomes |
| [`$marketing-utm-ru`](.agents/skills/marketing-utm-ru/SKILL.md) | Build campaign URLs and trace attribution |
| [`$marketing-refresh-ru`](.agents/skills/marketing-refresh-ru/SKILL.md) | Decide whether to update a page or write a new one |
| [`$marketing-offer-ru`](.agents/skills/marketing-offer-ru/SKILL.md) | Check a service page against seven buyer questions |
| [`$marketing-intent-ru`](.agents/skills/marketing-intent-ru/SKILL.md) | Map search intent to pages and next steps |
| [`$marketing-lead-ru`](.agents/skills/marketing-lead-ru/SKILL.md) | Trace a lead from submission through CRM to payment |
| [`$marketing-proofread-ru`](.agents/skills/marketing-proofread-ru/SKILL.md) | Check evidence behind marketing claims |
| [`$marketing-journey-ru`](.agents/skills/marketing-journey-ru/SKILL.md) | Review a buyer journey and test the proposed fix |
| [`$marketing-geo-ru`](.agents/skills/marketing-geo-ru/SKILL.md) | Distinguish brand mentions, source links and visits in AI search |
| [`$marketing-custdev-ru`](.agents/skills/marketing-custdev-ru/SKILL.md) | Prepare a customer interview around a recent choice |
| [`$marketing-jtbd-ru`](.agents/skills/marketing-jtbd-ru/SKILL.md) | Identify what prompted a change and what success looks like |
| [`$marketing-segments-ru`](.agents/skills/marketing-segments-ru/SKILL.md) | Define and test audience segments |
| [`$marketing-competitors-ru`](.agents/skills/marketing-competitors-ru/SKILL.md) | Compare alternatives against a buyer criterion |
| [`$marketing-positioning-ru`](.agents/skills/marketing-positioning-ru/SKILL.md) | Write and challenge a positioning hypothesis |
| [`$marketing-media-plan-ru`](.agents/skills/marketing-media-plan-ru/SKILL.md) | Forecast clicks, leads, payments and acquisition costs |
| [`$marketing-unit-economics-ru`](.agents/skills/marketing-unit-economics-ru/SKILL.md) | Calculate first-order contribution and break-even volume |
| [`$marketing-sales-team-ru`](.agents/skills/marketing-sales-team-ru/SKILL.md) | Design sales handoffs, responsibilities and capacity |

## Command line and tests

Run from the repository root with Node.js 22+ and Python 3.9+. These commands use the standard libraries only.

```sh
node .agents/skills/marketing-math-ru/scripts/models.cjs list
node .agents/skills/marketing-math-ru/scripts/models.cjs mix --example
node .agents/skills/marketing-media-plan-ru/scripts/model.cjs --example
python3 csv/check.py csv/ok.csv
```

Run the three test suites to check calculations, rounding, invalid inputs and product data.

```sh
node tests/run.cjs
node tests/strategy.cjs
python3 -B csv/test_check.py
```

## Privacy and attribution

The browser tools keep your inputs in memory. Exported files can include every field you entered. Use de-identified examples and review exports before sharing them. An external AI client processes what you send under its own terms.

Built by the [Upakuem.rf team](https://xn--80akojlxd.xn--p1ai/?utm_source=github&utm_medium=referral&utm_campaign=marketing_tools_ru&utm_content=readme_en_author). Optional reading links include campaign tags. Calculations and form answers stay out of those URLs.

## License

The [MIT License](LICENSE) allows commercial use, modification and redistribution. Keep the copyright and permission notices with copies or substantial portions. External pages linked from the toolkit and rights to third-party trademarks are outside the scope of this license.
