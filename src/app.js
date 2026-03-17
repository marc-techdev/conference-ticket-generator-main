/**
 * Conference Ticket Generator — Main Application
 * Handles avatar upload, form validation, and ticket generation.
 * @module app
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ============================================
  // DOM REFERENCES
  // ============================================
  const formView = document.getElementById("form-view");
  const ticketView = document.getElementById("ticket-view");
  const form = document.getElementById("ticket-form");

  // Avatar upload
  const uploadZone = document.getElementById("upload-zone");
  const uploadPreview = document.getElementById("upload-preview");
  const avatarInput = document.getElementById("avatar-input");
  const previewAvatar = document.getElementById("preview-avatar");
  const btnRemove = document.getElementById("btn-remove");
  const btnChange = document.getElementById("btn-change");
  const uploadInfo = document.getElementById("upload-info");
  const uploadInfoText = document.getElementById("upload-info-text");

  // Form fields
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const githubInput = document.getElementById("github");

  // Error spans
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const githubError = document.getElementById("github-error");

  // Ticket output
  const congratsName = document.getElementById("congrats-name");
  const congratsEmail = document.getElementById("congrats-email");
  const ticketAvatar = document.getElementById("ticket-avatar");
  const ticketName = document.getElementById("ticket-name");
  const ticketGithub = document.getElementById("ticket-github");
  const ticketNumber = document.getElementById("ticket-number");

  /** @type {string|null} Stored avatar Data URL */
  let avatarDataUrl = null;

  // ============================================
  // AVATAR UPLOAD
  // ============================================

  /**
   * Opens the file picker dialog.
   */
  function openFilePicker() {
    avatarInput.click();
  }

  /**
   * Validates and previews the selected avatar file.
   * @param {File} file - The selected image file
   */
  function handleFileSelect(file) {
    // Reset error state
    clearUploadError();

    // Validate file type
    const validTypes = ["image/jpeg", "image/png"];
    if (!validTypes.includes(file.type)) {
      showUploadError("Please upload a JPG or PNG image.");
      return;
    }

    // Validate file size (500KB max)
    const maxSize = 500 * 1024;
    if (file.size > maxSize) {
      showUploadError("File too large. Please upload a photo under 500KB.");
      return;
    }

    // Read file and show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      avatarDataUrl = e.target.result;
      previewAvatar.src = avatarDataUrl;
      showPreview();
    };
    reader.readAsDataURL(file);
  }

  /**
   * Switches to the avatar preview state.
   */
  function showPreview() {
    uploadZone.classList.add("view-hidden");
    uploadPreview.classList.remove("view-hidden");
  }

  /**
   * Switches back to the upload zone state, clearing the selected image.
   */
  function removeImage() {
    avatarDataUrl = null;
    previewAvatar.src = "";
    avatarInput.value = "";
    uploadPreview.classList.add("view-hidden");
    uploadZone.classList.remove("view-hidden");
    clearUploadError();
  }

  /**
   * Shows an error message below the upload area.
   * @param {string} message - Error message text
   */
  function showUploadError(message) {
    uploadInfoText.textContent = message;
    uploadInfo.classList.add("upload-info--error");
  }

  /**
   * Clears the upload error and resets to default info text.
   */
  function clearUploadError() {
    uploadInfoText.textContent =
      "Upload your photo (JPG or PNG, max size: 500KB).";
    uploadInfo.classList.remove("upload-info--error");
  }

  // Upload zone click
  uploadZone.addEventListener("click", openFilePicker);
  uploadZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openFilePicker();
    }
  });

  // File input change
  avatarInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  });

  // Drag and drop
  uploadZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadZone.classList.add("upload-zone--active");
  });

  uploadZone.addEventListener("dragleave", () => {
    uploadZone.classList.remove("upload-zone--active");
  });

  uploadZone.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadZone.classList.remove("upload-zone--active");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  });

  // Preview actions
  btnRemove.addEventListener("click", removeImage);
  btnChange.addEventListener("click", openFilePicker);

  // ============================================
  // FORM VALIDATION
  // ============================================

  /**
   * Validates a text field is not empty.
   * @param {HTMLInputElement} input - The input element
   * @param {HTMLElement} errorEl - The error message element
   * @returns {boolean} Whether the field is valid
   */
  function validateRequired(input, errorEl) {
    const value = input.value.trim();
    if (!value) {
      input.classList.add("form-input--error");
      errorEl.classList.add("is-visible");
      return false;
    }
    input.classList.remove("form-input--error");
    errorEl.classList.remove("is-visible");
    return true;
  }

  /**
   * Validates an email field with regex.
   * @param {HTMLInputElement} input - The email input
   * @param {HTMLElement} errorEl - The error message element
   * @returns {boolean} Whether the email is valid
   */
  function validateEmail(input, errorEl) {
    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value || !emailRegex.test(value)) {
      input.classList.add("form-input--error");
      errorEl.classList.add("is-visible");
      return false;
    }
    input.classList.remove("form-input--error");
    errorEl.classList.remove("is-visible");
    return true;
  }

  // Clear errors on input
  fullNameInput.addEventListener("input", () => {
    if (fullNameInput.value.trim()) {
      fullNameInput.classList.remove("form-input--error");
      nameError.classList.remove("is-visible");
    }
  });

  emailInput.addEventListener("input", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.remove("form-input--error");
      emailError.classList.remove("is-visible");
    }
  });

  githubInput.addEventListener("input", () => {
    if (githubInput.value.trim()) {
      githubInput.classList.remove("form-input--error");
      githubError.classList.remove("is-visible");
    }
  });

  // ============================================
  // TICKET GENERATION
  // ============================================

  /**
   * Generates a random 5-digit ticket number.
   * @returns {string} Formatted ticket number like "#01609"
   */
  function generateTicketNumber() {
    const num = Math.floor(Math.random() * 100000);
    return `#${num.toString().padStart(5, "0")}`;
  }

  /**
   * Populates the ticket view with user data and switches views.
   * @param {Object} data - Form data
   * @param {string} data.fullName - User's full name
   * @param {string} data.email - User's email
   * @param {string} data.github - User's GitHub username
   * @param {string|null} data.avatar - Avatar Data URL or null
   */
  function generateTicket(data) {
    // Populate congrats heading
    congratsName.textContent = data.fullName;
    congratsEmail.textContent = data.email;

    // Populate ticket card
    ticketName.textContent = data.fullName;

    // Ensure GitHub username starts with @
    const ghUsername = data.github.startsWith("@")
      ? data.github
      : `@${data.github}`;
    ticketGithub.textContent = ghUsername;

    // Set avatar
    if (data.avatar) {
      ticketAvatar.src = data.avatar;
      ticketAvatar.alt = `${data.fullName}'s avatar`;
    } else {
      ticketAvatar.src = "./assets/images/image-avatar.jpg";
      ticketAvatar.alt = "Default avatar";
    }

    // Generate ticket number
    ticketNumber.textContent = generateTicketNumber();

    // Switch views
    formView.classList.add("view-hidden");
    ticketView.classList.remove("view-hidden");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ============================================
  // FORM SUBMISSION
  // ============================================

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateRequired(fullNameInput, nameError);
    const isEmailValid = validateEmail(emailInput, emailError);
    const isGithubValid = validateRequired(githubInput, githubError);

    // All valid? Generate ticket
    if (isNameValid && isEmailValid && isGithubValid) {
      generateTicket({
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        github: githubInput.value.trim(),
        avatar: avatarDataUrl,
      });
    }
  });
});
