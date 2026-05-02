<div align="center">

# LLMOps Release Guard

![LLMOps](https://img.shields.io/badge/LLMOps-Release%20Guard-020617?style=for-the-badge)
![DevOps](https://img.shields.io/badge/DevOps-CI%2FCD-22d3ee?style=for-the-badge)
![CI](https://img.shields.io/github/actions/workflow/status/abdulazizbalu/llmops-release-guard/ci.yml?style=for-the-badge&label=CI)

Release checks for AI services before they hit production.

[Live demo](https://abdulazizbalu.github.io/llmops-release-guard/)

</div>

![Preview](./assets/preview.svg)

## What It Does

LLMOps Release Guard validates whether an AI service is safe enough to deploy:

- health endpoint exists
- rollback plan is documented
- budget and token limits are configured
- model provider is approved
- observability is enabled
- required environment variables are declared

## Run

```bash
npm test
npm run check
```

## Why It Matters

AI apps fail differently from normal apps: cost spikes, latency spikes, prompt regressions, model outages, and missing rollback paths. This project shows DevOps thinking adapted to LLM products.

