
"use strict";

// ==========================================
// 1. SELECT HTML ELEMENTS USING querySelector
// ==========================================

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const themeToggle = document.querySelector("#themeToggle");

const contactForm = document.querySelector("#contactForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");

const formSuccess = document.querySelector("#formSuccess");


// ==========================================
// 2. MOBILE MENU TOGGLE
// ==========================================

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close mobile menu after clicking navigation links

navLinks.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");

    menuToggle.textContent = "☰";

  });

});


// ==========================================
// 3. LIGHT / DARK THEME WITH LOCAL STORAGE
// ==========================================

// Get previously saved theme

const savedTheme = localStorage.getItem("portfolioTheme");

// Apply saved theme when website loads

if (savedTheme === "dark") {

  document.body.classList.add("dark-theme");

}

// Update theme button icon and accessibility label

function updateThemeButton() {

  const isDark = document.body.classList.contains("dark-theme");

  themeToggle.textContent = isDark ? "☀️" : "🌙";

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );

}

// Set correct button icon on page load

updateThemeButton();

// Change theme when button is clicked

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-theme");

  const currentTheme = document.body.classList.contains("dark-theme")
    ? "dark"
    : "light";

  // Save selected theme in localStorage

  localStorage.setItem("portfolioTheme", currentTheme);

  updateThemeButton();

});


// ==========================================
// 4. CONTACT FORM VALIDATION
// ==========================================

contactForm.addEventListener("submit", (event) => {

  // Prevent default form submission

  event.preventDefault();

  // Clear previous error messages

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  // Remove previous error styles

  nameInput.classList.remove("input-error");
  emailInput.classList.remove("input-error");
  messageInput.classList.remove("input-error");

  // Read form values

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  let isValid = true;


  // ========================================
  // NAME VALIDATION
  // ========================================

  if (name === "") {

    nameError.textContent = "Name is required.";

    nameInput.classList.add("input-error");

    isValid = false;

  }


  // ========================================
  // EMAIL VALIDATION
  // ========================================

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {

    emailError.textContent = "Email address is required.";

    emailInput.classList.add("input-error");

    isValid = false;

  } else if (!emailPattern.test(email)) {

    emailError.textContent = "Please enter a valid email address.";

    emailInput.classList.add("input-error");

    isValid = false;

  }


  // ========================================
  // MESSAGE VALIDATION
  // ========================================

  if (message === "") {

    messageError.textContent = "Message is required.";

    messageInput.classList.add("input-error");

    isValid = false;

  } else if (message.length < 20) {

    messageError.textContent =
      `Message must contain at least 20 characters. You entered ${message.length}.`;

    messageInput.classList.add("input-error");

    isValid = false;

  }


  // ========================================
  // SUCCESS MESSAGE
  // ========================================

  if (isValid) {

    formSuccess.textContent =
      `Thank you, ${name}! Your form passed validation successfully.`;

    // Reset form after successful validation

    contactForm.reset();

  }

});
