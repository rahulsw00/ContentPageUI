const form = document.getElementById("contact-form");
const resetBtn = document.getElementById("reset-btn");
const successState = document.getElementById("success");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const submitBtn = form.querySelector(".submit-btn");
  
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin></i> Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    form.classList.add("hidden");
    successState.classList.remove("hidden");
  }, 2000)
})

resetBtn.addEventListener("click", () => {
  form.reset();
  form.classList.remove("hidden");
  successState.classList.add("hidden");

  const submitBtn = form.querySelector(".submit-btn");
  submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
  submitBtn.disabled = false;
})