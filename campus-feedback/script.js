const form = document.getElementById("feedbackForm");
const message = document.getElementById("message");
const output = document.getElementById("output");

const MIN_LENGTH = 10;
const MAX_LENGTH = 500;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show a message safely (textContent, never innerHTML)
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const feedback = document.getElementById("feedback").value.trim();

  // 1. All fields must be filled
  if (name === "" || email === "" || feedback === "") {
    showMessage("All fields are required.", "error");
    return;
  }

  // 2. Email format check
  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  // 3. Feedback length check
  if (feedback.length < MIN_LENGTH || feedback.length > MAX_LENGTH) {
    showMessage(
      "Feedback must be between " + MIN_LENGTH + " and " + MAX_LENGTH + " characters.",
      "error"
    );
    return;
  }

  // 4. Display feedback safely as plain text (prevents XSS)
  const entry = document.createElement("p");
  entry.textContent = name + " (" + email + "): " + feedback;
  output.appendChild(entry);

  showMessage("Thank you! Your feedback was submitted.", "success");
  form.reset();
});