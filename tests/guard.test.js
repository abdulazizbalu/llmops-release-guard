const test = require("node:test");
const assert = require("node:assert/strict");
const { validateReleasePlan } = require("../src/guard");

test("valid release plan is ready", () => {
  const result = validateReleasePlan({
    service: "ai-api",
    healthcheck: { url: "/health" },
    rollback: { strategy: "previous container image" },
    budget: { monthlyUsd: 100, maxTokensPerRequest: 6000 },
    model: { provider: "openai" },
    observability: { logs: true, metrics: true },
    env: ["OPENAI_API_KEY", "DATABASE_URL"]
  });

  assert.equal(result.status, "ready");
  assert.equal(result.failed, 0);
});

test("unsafe release plan is blocked", () => {
  const result = validateReleasePlan({
    service: "ai-api",
    budget: { monthlyUsd: 0, maxTokensPerRequest: 50000 },
    model: { provider: "random-model-host" },
    observability: { logs: true, metrics: false },
    env: ["OPENAI_API_KEY"]
  });

  assert.equal(result.status, "blocked");
  assert.ok(result.failed > 0);
});

