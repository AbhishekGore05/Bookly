const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");
const contactEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (contactForm) {
    contactForm.noValidate = true;
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = contactName?.value.trim() || "";
        const email = contactEmail?.value.trim() || "";
        const message = contactMessage?.value.trim() || "";

        if (!name) {
            alert("Please enter your name.");
            contactName?.focus();
            return;
        }

        if (!email) {
            alert("Please enter your email.");
            contactEmail?.focus();
            return;
        }

        if (!contactEmailPattern.test(email)) {
            alert("Please enter a valid email address.");
            contactEmail?.focus();
            return;
        }

        if (!message) {
            alert("Please enter your message.");
            contactMessage?.focus();
            return;
        }

        if (message.length < 10) {
            alert("Message must be at least 10 characters long.");
            contactMessage?.focus();
            return;
        }

        const contactMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];
        contactMessages.push({
            name,
            email,
            message,
            submittedAt: new Date().toISOString()
        });

        localStorage.setItem("contactMessages", JSON.stringify(contactMessages));

        alert("Thank you! Your message has been saved.");
        contactForm.reset();
    });
}
