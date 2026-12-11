
// =========================================
// CONTACT FORM
// =========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        // GANTI DENGAN EMAIL KAMU
        const receiverEmail = "YOUR_EMAIL@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Nama: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Pesan:\n" + message
        );

        const mailtoLink =
            "mailto:" + receiverEmail +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        window.location.href = mailtoLink;

    });

}


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
