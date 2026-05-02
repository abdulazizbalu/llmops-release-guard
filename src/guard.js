const APPROVED_PROVIDERS = ["openai", "anthropic", "local"];

function validateReleasePlan(plan) {
  const checks = [
    check(Boolean(plan.service), "service name is set", "missing service name"),
    check(Boolean(plan.healthcheck?.url), "healthcheck URL is configured", "missing healthcheck URL"),
    check(Boolean(plan.rollback?.strategy), "rollback strategy is documented", "missing rollback strategy"),
    check(Number(plan.budget?.monthlyUsd || 0) > 0, "monthly AI budget is configured", "missing monthly AI budget"),
    check(Number(plan.budget?.maxTokensPerRequest || 0) <= 20000, "token limit is safe", "token limit is too high"),
    check(APPROVED_PROVIDERS.includes(plan.model?.provider), "model provider is approved", "model provider is not approved"),
    check(Boolean(plan.observability?.logs && plan.observability?.metrics), "logs and metrics are enabled", "observability is incomplete"),
    check(Array.isArray(plan.env) && plan.env.length >= 2, "required env variables are declared", "too few env variables declared")
  ];

  const passed = checks.filter((item) => item.pass).length;
  return {
    passed,
    failed: checks.length - passed,
    score: Number(((passed / checks.length) * 100).toFixed(1)),
    status: passed === checks.length ? "ready" : "blocked",
    checks
  };
}

function check(pass, ok, fail) {
  return { pass, message: pass ? ok : fail };
}

module.exports = { validateReleasePlan };

