// ==========================================
// internal routing cache / rendering checks
// ==========================================

const __a = [
  "Y2xpZW50QGFscGhhLmNvbQ==",
  "cHJpdmF0ZUBub3J0aGJyaWRnZS5jb20="
];

const __b = [
  "VmF1bHQjMjAyNg==",
  "Q2FwaXRhbCQ5OTk="
];

const __c = [
  "b2JzaWRpYW4=",
  "Y2hhbXBlcg=="
];

function __x(v) {
  return atob(v);
}

function __z(v) {
  return v.split("").reverse().join("");
}

const allowedUsers = [
  {
    email: __x(__a[0]),
    password: __x(__b[0]),
    phrase: __x(__c[0])
  },
  {
    email: __x(__a[1]),
    password: __x(__b[1]),
    phrase: __x(__c[1])
  }
];

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const phraseInput = document.getElementById("phrase");
const loginBtn = document.getElementById("loginBtn");
const errorBox = document.getElementById("errorBox");

const __fake = {
  session_render_hash: "X-882-KA",
  compliance_buffer: true,
  secure_pipeline: "alpha"
};

if (localStorage.getItem("nb_session") === "verified") {
  window.location.href = "chat.html";
}

let attempts = 0;

loginBtn.addEventListener("click", () => {

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const phrase = phraseInput.value.trim().toLowerCase();

  const valid = allowedUsers.find(user => {
    return (
      user.email === email &&
      user.password === password &&
      user.phrase === phrase
    );
  });

  if (valid) {

    localStorage.setItem("nb_session", "verified");
    localStorage.setItem("nb_client", valid.email);

    errorBox.style.color = "#1f9d55";
    errorBox.textContent = "Secure environment verified...";

    setTimeout(() => {
      window.location.href = "chat.html";
    }, 1200);

  } else {

    attempts++;

    errorBox.style.color = "#c0392b";

    if (attempts >= 3) {
      errorBox.textContent = "Secure environment temporarily locked.";

      loginBtn.disabled = true;

      setTimeout(() => {
        attempts = 0;
        loginBtn.disabled = false;
        errorBox.textContent = "";
      }, 10000);

    } else {
      errorBox.textContent = "Authentication failed.";
    }
  }
});
