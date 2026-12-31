---
title: "How Fast AI Training Compute Has Grown, 2010 to 2026"
date: "2026-12-20"
summary: "The biggest AI training run on record used about 10.2 orders of magnitude more compute than 2010's largest. The frontier has grown about 4.4 times a year."
tags: ["tech"]
region: "global"
kind: "history"
dataYear: 2026
checked: "2026-12-31"
sources: ["https://ourworldindata.org/grapher/artificial-intelligence-training-computation", "https://epoch.ai/data/ai-models"]
related: ["ai-models-by-country-2026", "electricity-demand-growth-2025", "objects-in-space-1957-2025"]
faq:
  - q: "How fast is AI training compute growing?"
    a: "The compute used in the largest AI training runs has grown about 4.4 times a year since 2010."
  - q: "How much more compute do today's models use than GPT-4?"
    a: "GPT-4 used about 21×10²⁴ operations to train in 2023. The largest run on record, GPT-6 Astra, used about 940×10²⁴."
---
The largest AI training runs have grown about 4.4 times bigger every year since 2010. The top model
in Epoch AI's records, GPT-6 Astra, used about 940×10²⁴ floating-point operations to
train, roughly 10.2 orders of magnitude more than the biggest model of 2010.

```chart
type: bar
title: "The biggest AI training runs"
subtitle: "Training compute, in 10^24 floating-point operations (one entry per model family)"
decimals: 1
source: "Epoch AI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/artificial-intelligence-training-computation"
data:
  - ["GPT-6 Astra", 940.0]
  - ["Grok 4", 500.0]
  - ["GPT-4.5", 380.0]
  - ["Grok 3", 350.0]
  - ["GPT-5", 66.0]
  - ["Llama 4 Behemoth", 51.8]
  - ["Gemini 1.0 Ultra", 50.0]
  - ["Composer 2.5", 38.7]
  - ["Llama 3.1-405B", 38.0]
  - ["Claude 3.7 Sonnet", 33.5]
  - ["Grok-2", 29.6]
  - ["Claude 3.5 Sonnet", 27.0]
  - ["Doubao-pro", 25.1]
  - ["MAI-Base-2", 24.0]
  - ["Composer 2", 23.2]
  - ["GPT-4", 21.0]
  - ["Kimi K3", 20.0]
  - ["Nemotron-4 340B", 18.0]
  - ["Qwen3-Max", 15.1]
  - ["Mistral Large 4", 12.4]
  - ["Inkling", 11.0]
  - ["Pangu Ultra", 10.7]
  - ["Aramco Metabrain AI", 10.5]
  - ["LongCat-2.0", 10.1]
  - ["Inflection-2", 10.0]
  - ["DeepSeek-V4-Pro", 9.7]
  - ["Reka Core", 8.4]
  - ["Inflection-2.5", 8.0]
  - ["Llama-3.1-Nemotron-70B-Instruct", 7.9]
  - ["Llama 3-70B", 7.9]
```

```chart
type: column
title: "Number of AI models trained with more than 10^23 operations"
subtitle: "By year of publication (2026 is up to mid-December)"
sort: "none"
source: "Epoch AI via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/artificial-intelligence-training-computation"
data:
  - ["2018", 0]
  - ["2019", 1]
  - ["2020", 2]
  - ["2021", 8]
  - ["2022", 21]
  - ["2023", 27]
  - ["2024", 39]
  - ["2025", 37]
  - ["2026", 29]
```

- GPT-3 (2020) used about 0.3×10²⁴ operations and GPT-4 (2023) about 21×10²⁴. Today's top model used roughly 940×10²⁴.
- 26 models in the records were trained with more than 10²⁵ operations, a scale no model reached before 2023.
- 164 models crossed 10²³ operations, about the scale of GPT-3. In 2019 only one did.
- The records hold 550 notable models with a known or estimated compute figure.

## How we made this

We used Epoch AI's database of notable AI models, as published by Our World in Data (downloaded 31 December 2026; the
newest model is dated 17 December 2026). Compute is the total number of floating-point operations used to train a
model; many figures are Epoch AI's estimates rather than numbers the developer published. We grouped versions of the
same model (such as two GPT-4 snapshots) and show the 30 largest. The yearly growth rate compares the largest run up to
2026 with the largest of 2010. Our World in Data publishes this data under the CC BY 4.0 licence; we credit both OWID and the original source. The code is in `data/ai-training-compute-2010-2026/`.
