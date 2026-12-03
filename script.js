const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent = "Thank you! Your message has been sent.";
                contactForm.reset();
            } else {
                formStatus.textContent = "Message could not be sent. Please try again.";
            }
        } catch (error) {
            formStatus.textContent = "Connection error. Please try again.";
        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    });
}

console.log("ATELIER Website Loaded Successfully!");
