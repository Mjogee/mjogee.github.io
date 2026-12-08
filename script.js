// 1. Welcome Screen Animation (auto-dismisses after 1.6s or immediately on click)
const welcomeScreen = document.getElementById("welcome-screen");

function hideWelcomeScreen() {
  if (welcomeScreen && !welcomeScreen.classList.contains("hidden")) {
    welcomeScreen.classList.add("hidden");
  }
}

setTimeout(hideWelcomeScreen, 1600);

if (welcomeScreen) {
  welcomeScreen.addEventListener("click", hideWelcomeScreen);
}

// 2. Dark Mode Toggle with LocalStorage Memory
const themeToggle = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
  rootElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️ Light";
}

themeToggle.addEventListener("click", () => {
  const isDark = rootElement.getAttribute("data-theme") === "dark";

  if (isDark) {
    rootElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙 Dark";
    localStorage.setItem("theme", "light");
  } else {
    rootElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️ Light";
    localStorage.setItem("theme", "dark");
  }
});

// 3. Contact Form AJAX Submission
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (contactForm.action.includes("YOUR_FORM_ID")) {
      formStatus.style.color = "#ef4444";
      formStatus.textContent = "Setup reminder: Replace YOUR_FORM_ID in index.html with your Formspree ID.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        formStatus.style.color = "#10b981";
        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
      } else {
        formStatus.style.color = "#ef4444";
        formStatus.textContent = "Something went wrong. Please email mhjogee@gmail.com directly.";
      }
    } catch (error) {
      formStatus.style.color = "#ef4444";
      formStatus.textContent = "Network error. Please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}