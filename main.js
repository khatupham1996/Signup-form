const form = document.querySelector("form");
const email = document.getElementById("email");
const error = document.getElementById("email-error");
const signupForm = document.getElementById("signup-form");
const successMessage = document.getElementById("success-message");
const userEmailSpan = document.getElementById("user-email");
const dismissBtn = document.getElementById("dismiss-btn");

// Regular expression for email validation as per HTML specification
const emailRegExp = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)*$/i;

// Check if the email is valid
const isValidEmail = () => {
  const validity = email.value.length !== 0 && emailRegExp.test(email.value);
  return validity;
};

// Update email input class based on validity
const setEmailClass = (isValid) => {
  if (isValid) {
    email.className = "valid p-3 rounded-3 border-1";
    email.style.borderColor = "#28a745";
    email.style.backgroundColor = "#f8fff9";
    email.style.color = "#000";
  } else {
    email.className = "invalid p-3 rounded-3 border-1";
    email.style.borderColor = "#FF5C00";
    email.style.backgroundColor = "#FFF4F2";
    email.style.color = "#FF5C00";
  }
};

// Update error message and visibility
const updateError = (isValidInput) => {
  if (isValidInput) {
    error.textContent = "";
    error.removeAttribute("class");
  } else {
    error.style.color = "#FF5C00";
    error.textContent = "Valid email required";
    error.setAttribute("class", "active");
  }
};
// Show success message with animation
const showSuccessMessage = (userEmail) => {
  // Update the email in success message
  userEmailSpan.textContent = userEmail;

  // Hide signup form with fade out
  signupForm.classList.add("fade-out");

  setTimeout(() => {
    signupForm.classList.add("hidden");
    signupForm.classList.remove("fade-out");

    // Show success message with fade in
    successMessage.classList.remove("hidden");
    successMessage.classList.add("fade-in");

    setTimeout(() => {
      successMessage.classList.remove("fade-in");
    }, 500);
  }, 500);
};
const showSignupForm = () => {
  successMessage.classList.add("fade-out");
  setTimeout(() => {
    successMessage.classList.add("hidden");
    successMessage.classList.remove("fade-out");

    // show sign up form with fade in
    signupForm.classList.remove("hidden");
    signupForm.classList.add("fade-in");

    // reset form
    form.reset();
    email.className = "p-3 rounded-3 border-1";
    error.textContent = "";
    error.removeAttribute("class");

    setTimeout(() => {
      signupForm.classList.remove("fade-in");
    }, 500);
  }, 500);
};
// Initialize email validity on page load
// const initializeValidation = () => {
//   const emailInput = isValidEmail();
//   emailInput.style.color = "#FF5C00";
//   setEmailClass(emailInput);
// };

// Handle input event to update email validity
const handleInput = () => {
  const emailInput = isValidEmail();
  setEmailClass(emailInput);
  updateError(emailInput);
};

// Handle form submission to show error if email is invalid
const handleSubmit = (event) => {
  event.preventDefault();

  const emailInput = isValidEmail();
  setEmailClass(emailInput);
  updateError(emailInput);
  if (emailInput) {
    showSuccessMessage(email.value);
  }
};

const handleDismiss = (event) => {
  event.preventDefault();
  showSignupForm();
};
// window.addEventListener("load", initializeValidation);
email.addEventListener("input", handleInput);
form.addEventListener("submit", handleSubmit);
dismissBtn.addEventListener("click", handleDismiss);
