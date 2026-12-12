document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("senderName").value.trim();
      feedback.textContent = `Thanks, ${nameInput || "friend"}! Your message has been received by Cyber-Panda.`;
      feedback.classList.remove("d-none");
      form.reset();
    });
  }
});
