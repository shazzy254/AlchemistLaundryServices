// Get elements
const bookBtn = document.getElementById("bookBtn");
const formContainer = document.getElementById("formContainer");
const bookingForm = document.getElementById("bookingForm");
const confirmationMessage = document.getElementById("confirmationMessage");

// Show/hide form on button click
bookBtn.addEventListener("click", () => {
    formContainer.classList.toggle("hidden");
});

// Handle form submission
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload

    const name = document.getElementById("name").value;
    const location = document.getElementById("location").value;
    const service = document.getElementById("service").value;

    // Display confirmation message
    confirmationMessage.textContent = `Thanks ${name}! We'll pick up your laundry for ${service} at ${location} soon. 😊`;
    confirmationMessage.classList.remove("hidden");

    // Reset form and hide it
    bookingForm.reset();
    formContainer.classList.add("hidden");
});
