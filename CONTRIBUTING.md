# Contributing

LLMOps Release Guard validates AI service readiness before deployment.

## Workflow

1. Update checks in a focused branch.
2. Run `npm test` and `npm run check`.
3. Keep release failures explainable.

## Quality Bar

- Release checks should be deterministic.
- Risk messages should be actionable.
- CI should fail on unsafe release plans.

