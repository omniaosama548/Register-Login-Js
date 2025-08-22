const form = document.getElementById("registerForm");
const toastEl = document.getElementById("toast");
const toastBody = document.getElementById("toast-body");
const toast = new bootstrap.Toast(toastEl);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // ✅ Validation
  if (name === "") {
    showToast("❌ Name is required!", "bg-danger");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast("❌ Enter a valid email!", "bg-danger");
    return;
  }

  if (password.length < 6) {
    showToast("❌ Password must be at least 6 characters!", "bg-danger");
    return;
  }

  const userData = { Name: name, Email: email, Password: password };

  try {
    const res = await axios.post("https://psotsomnapi.runasp.net/api/Auth/Register", userData);

    showToast("✅ Registered successfully!", "bg-success");
    console.log(res.data);

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  } catch (error) {
    showToast(error.response.data, "bg-danger");
    console.error(error.response ? error.response.data : error.message);
  }
});

// 🎯 Function to show toast
function showToast(message, color) {
  toastEl.classList.remove("bg-success", "bg-danger");
  toastEl.classList.add(color);
  toastBody.innerText = message;
  toast.show();
}

