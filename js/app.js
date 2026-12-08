(() => {
  const rules = {
    length: value => value.length >= 8,
    upper: value => /[A-Z]/.test(value),
    lower: value => /[a-z]/.test(value),
    number: value => /\d/.test(value),
    special: value => /[^A-Za-z0-9]/.test(value)
  };
  const premiumInput = document.getElementById("premiumPassword");
  const strengthText = document.getElementById("strengthText");
  const progressBar = document.getElementById("progressBar");
  const ruleItems = [...document.querySelectorAll(".rules li")];
  const basicInput = document.getElementById("basicPassword");
  const basicHint = document.getElementById("basicHint");

  // Eye toggle shared by both Basic and Premium password fields.
  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.toggle);
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      button.classList.toggle("is-visible", visible);
      button.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    });
  });

  basicInput.addEventListener("input", () => {
    const valid = basicInput.value.length >= 8;
    basicHint.textContent = valid ? "Password length looks good" : "Min 8 characters";
    basicHint.classList.toggle("hint-valid", valid);
  });

  function updateStrength() {
    const value = premiumInput.value;
    const results = Object.entries(rules).map(([key, test]) => [key, test(value)]);
    const passed = results.filter(([, valid]) => valid).length;

    ruleItems.forEach(item => {
      const key = item.dataset.rule;
      const valid = rules[key](value);
      item.classList.toggle("valid", valid);
      item.classList.toggle("invalid", value.length > 0 && !valid);
    });

    let label = "Weak";
    let color = "#ed4444";
    let width = passed * 20;
    if (passed >= 5) {
      label = "Strong";
      color = "#22a45e";
      width = 100;
    } else if (passed >= 3) {
      label = "Medium";
      color = "#e7a12d";
    } else if (passed >= 1) {
      label = "Weak";
      color = "#ed4444";
    }
    if (!value) {
      label = "Weak";
      width = 0;
    }
    strengthText.textContent = label;
    strengthText.style.color = color;
    progressBar.style.width = `${width}%`;
    progressBar.style.background = color;
    document.getElementById("premiumInputBox").style.borderColor = value && passed === 5 ? "#22a45e" : "#22a45e";
  }
  premiumInput.addEventListener("input", updateStrength);
  updateStrength();
})();