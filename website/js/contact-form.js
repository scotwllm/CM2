setTimeout(() => {
  console.log("contact-form.js loaded");

  const form = document.getElementById("contact-form");
  if (!form) return;

  const sendButton = form.querySelector("button[type='submit']");
  if (!sendButton) return;

  let rules = {};
  let lock = false;

  function validateForm() {
    let allValid = true;

    for (const [name, rule] of Object.entries(rules)) {
      if (name === "submit") continue;

      const input = form.querySelector(`[name="${name}"]`);
      if (!input) continue;

      const value = input.value.trim();
      const isValid = rule.pattern
        ? new RegExp(rule.pattern).test(value)
        : value.length > 0;

      allValid = allValid && isValid;
    }

    sendButton.disabled = lock && !allValid;
  }

  fetch("/json/form-rules.json")
    .then(res => res.ok ? res.json() : Promise.reject(res.status))
    .then(data => {
      rules = data.fields.reduce((acc, field) => {
        acc[field.name] = field;
        return acc;
      }, {});
      rules.submit = data.submit || {};
      lock = rules.submit.lockUntilValid || false;

      form.addEventListener("input", validateForm);
      form.addEventListener("submit", e => {
        validateForm();
        if (sendButton.disabled) e.preventDefault();
      });

      validateForm();
    })
    .catch(err => {
      console.error("Validator failed to initialize:", err);
    });
}, 100);