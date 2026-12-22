const form = document.getElementById("admissionForm");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const jsonResponse = document.getElementById("jsonResponse");

function showError(field, text) {
  document.getElementById(field + "Error").textContent = text;

  const input = document.getElementById(field);
  if (input) {
    input.classList.add("invalid");
  }
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((error) => {
    error.textContent = "";
  });

  document.querySelectorAll(".invalid").forEach((input) => {
    input.classList.remove("invalid");
  });
}

function validateForm() {
  clearErrors();
  let valid = true;

  const fullName = document.getElementById("fullName").value.trim();
  const rollNumber = document.getElementById("rollNumber").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const dob = document.getElementById("dob").value;
  const course = document.getElementById("course").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const interests = document.querySelectorAll(
    'input[name="interests"]:checked',
  );
  const address = document.getElementById("address").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  if (!/^[A-Za-z ]+$/.test(fullName)) {
    showError("fullName", "Enter a valid name using letters and spaces only.");
    valid = false;
  }

  if (!/^\d+$/.test(rollNumber)) {
    showError("rollNumber", "Roll number must contain digits only.");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email", "Enter a valid email address.");
    valid = false;
  }

  if (!/^\d{11}$/.test(mobile)) {
    showError("mobile", "Mobile number must contain exactly 11 digits.");
    valid = false;
  }

  if (!dob) {
    showError("dob", "Please select your date of birth.");
    valid = false;
  } else {
    const today = new Date();
    const birthDate = new Date(dob + "T00:00:00");
    let age = today.getFullYear() - birthDate.getFullYear();

    if (
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    if (age < 16) {
      showError("dob", "Applicant must be at least 16 years old.");
      valid = false;
    }
  }

  if (!course) {
    showError("course", "Please select a course.");
    valid = false;
  }

  if (!gender) {
    showError("gender", "Please select your gender.");
    valid = false;
  }

  if (interests.length === 0) {
    showError("interests", "Select at least one interest.");
    valid = false;
  }

  if (address.length < 20) {
    showError("address", "Address must contain at least 20 characters.");
    valid = false;
  }

  if (password.length < 8) {
    showError("password", "Password must contain at least 8 characters.");
    valid = false;
  }

  if (confirmPassword !== password || !confirmPassword) {
    showError("confirmPassword", "Passwords do not match.");
    valid = false;
  }

  if (!terms) {
    showError("terms", "You must agree to the terms and conditions.");
    valid = false;
  }

  return valid;
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  message.textContent = "";
  jsonResponse.textContent = "";

  if (!validateForm()) {
    return;
  }

  const data = {
    fullName: document.getElementById("fullName").value.trim(),
    rollNumber: "F" + document.getElementById("rollNumber").value.trim(),
    email: document.getElementById("email").value.trim(),
    mobile: document.getElementById("mobile").value.trim(),
    dob: document.getElementById("dob").value,
    course: document.getElementById("course").value,
    gender: document.querySelector('input[name="gender"]:checked').value,
    interests: Array.from(
      document.querySelectorAll('input[name="interests"]:checked'),
    ).map((item) => item.value),
    address: document.getElementById("address").value.trim(),
    password: document.getElementById("password").value,
    terms: document.getElementById("terms").checked,
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const result = await response.json();
    message.textContent = "Form submitted successfully!";
    message.style.color = "#168a82";
    jsonResponse.textContent = JSON.stringify(result, null, 2);
  } catch (error) {
    message.textContent = "Submission failed. Please try again.";
    message.style.color = "#d63031";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit";
  }
});

form.addEventListener("reset", function () {
  clearErrors();
  message.textContent = "";
  jsonResponse.textContent = "";
});
