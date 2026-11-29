const contactForm = document.querySelector("#contact-form");
const submitButton = contactForm.querySelector('button[type="submit"]');
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  submitButton.disabled = true;
  delete formStatus.dataset.error;
  formStatus.textContent = "Sending…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(contactForm),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Form submission failed");
    contactForm.reset();
    formStatus.textContent = "Message sent. Thank you!";
  } catch {
    formStatus.dataset.error = "";
    formStatus.textContent = "Couldn’t confirm delivery. Try again or email me directly.";
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
  }
});
