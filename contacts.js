const contactForm = document.querySelector(".contact-form");
const contactStatus = document.querySelector("#contactStatus");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = contactForm.querySelector("#name").value.trim();
    const email = contactForm.querySelector("#email").value.trim();
    const message = contactForm.querySelector("#message").value.trim();

    contactStatus.textContent = "Отправка...";
    submitButton.disabled = true;

    try {
        const response = await fetch("https://website-backendia.onrender.com/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            contactStatus.textContent = "Сообщение отправлено!";
            contactForm.reset();
        } else {
            contactStatus.textContent = data.error || "Ошибка отправки";
        }
    } catch {
        contactStatus.textContent = "Не удалось связаться с сервером";
    } finally {
        submitButton.disabled = false;
    }
});