document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm")
  const usernameInput = document.getElementById("username")
  const passwordInput = document.getElementById("password")
  const codeInput = document.getElementById("code")
  const errorMessageDiv = document.getElementById("errorMessage")

  const correctUsername = "VMML"
  const correctPassword = "123VMML"
  const correctCode = "123456789"

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault() // Prevent default form submission

    const enteredUsername = usernameInput.value
    const enteredPassword = passwordInput.value
    const enteredCode = codeInput.value

    errorMessageDiv.textContent = "" // Clear previous error messages

    if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
      errorMessageDiv.style.color = "#28a745" // Green for success
      errorMessageDiv.textContent = "Login successful! Redirecting..."
      window.location.href = "dashboard.html" // Redirect to the new dashboard page
      console.log("Login successful!")
    } else {
      errorMessageDiv.style.color = "#dc3545" // Red for error
      errorMessageDiv.textContent = "Invalid username, password or code. Please try again."
      console.log("Login failed: Invalid credentials.")
    }
  })
})