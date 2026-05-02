const checks = [
  ["Healthcheck", "configured", true],
  ["Rollback", "blue-green fallback", true],
  ["AI budget", "$250/month cap", true],
  ["Token limit", "8k per request", true],
  ["Observability", "logs + metrics", true],
  ["Provider policy", "approved model host", true]
];

document.querySelector("#checks").innerHTML = checks.map(([name, detail, pass]) => `
  <article>
    <span>${pass ? "PASS" : "FAIL"}</span>
    <h2>${name}</h2>
    <p>${detail}</p>
  </article>
`).join("");

