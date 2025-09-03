const pwd = document.getElementById("pwd");

const bar = document.getElementById("bar");

const label = document.getElementById("label");

pwd.addEventListener("input", () => {

  const value = pwd.value;

  let score = 0;

  if (value.length > 6) score++;

  if (/[A-Z]/.test(value)) score++;

  if (/[0-9]/.test(value)) score++;

  if (/[^A-Za-z0-9]/.test(value)) score++;

  let strength = "";

  let color = "red";

  let width = "25%";

  if (score <= 1) {

    strength = "Weak";

    color = "red";

    width = "25%";

  } else if (score === 2) {

    strength = "Medium";

    color = "orange";

    width = "50%";

  } else if (score === 3) {

    strength = "Strong";

    color = "yellow";

    width = "75%";

  } else if (score === 4) {

    strength = "Very Strong";

    color = "green";

    width = "100%";

  }

  bar.style.width = width;

  bar.style.background = color;

  label.textContent = `Strength: ${strength}`;

});