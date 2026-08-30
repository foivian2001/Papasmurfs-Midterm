/* ==================================================
   PAPASMURFS MIDTERM
   Contact Form Validation
================================================== */


/* ---------- DOM ELEMENTS ---------- */

const contactForm =
    document.querySelector(
        "#contactForm"
    );

const contactName =
    document.querySelector(
        "#contactName"
    );

const contactEmail =
    document.querySelector(
        "#contactEmail"
    );

const contactSubject =
    document.querySelector(
        "#contactSubject"
    );

const contactMessage =
    document.querySelector(
        "#contactMessage"
    );


const nameError =
    document.querySelector(
        "#nameError"
    );

const emailError =
    document.querySelector(
        "#emailError"
    );

const subjectError =
    document.querySelector(
        "#subjectError"
    );

const messageError =
    document.querySelector(
        "#messageError"
    );


/* ---------- CONFIRMATION ELEMENTS ---------- */

const confirmationName =
    document.querySelector(
        "#confirmationName"
    );

const confirmationEmail =
    document.querySelector(
        "#confirmationEmail"
    );

const confirmationSubject =
    document.querySelector(
        "#confirmationSubject"
    );

const confirmationMessage =
    document.querySelector(
        "#confirmationMessage"
    );


/* ---------- EMAIL VALIDATION ---------- */

function validEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(
        email
    );
}


/* ---------- CLEAR ERRORS ---------- */

function clearErrors() {

    nameError.textContent =
        "";

    emailError.textContent =
        "";

    subjectError.textContent =
        "";

    messageError.textContent =
        "";
}


/* ---------- FORM SUBMISSION ---------- */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            clearErrors();


            const name =
                contactName.value.trim();

            const email =
                contactEmail.value.trim();

            const subject =
                contactSubject.value.trim();

            const message =
                contactMessage.value.trim();


            let formIsValid =
                true;


            /* NAME */

            if (name.length < 2) {

                nameError.textContent =
                    "Please enter your name.";

                formIsValid =
                    false;
            }


            /* EMAIL */

            if (!validEmail(email)) {

                emailError.textContent =
                    "Please enter a valid email address.";

                formIsValid =
                    false;
            }


            /* SUBJECT */

            if (subject.length < 3) {

                subjectError.textContent =
                    "Please enter a subject.";

                formIsValid =
                    false;
            }


            /* MESSAGE */

            if (message.length < 10) {

                messageError.textContent =
                    "Your message must contain at least 10 characters.";

                formIsValid =
                    false;
            }


            if (!formIsValid) {

                return;
            }


            /* SAVE MESSAGE */

            const contactEntry = {

                id:
                    Date.now(),

                name:
                    name,

                email:
                    email,

                subject:
                    subject,

                message:
                    message,

                date:
                    new Date().toLocaleString()

            };


            const storedMessages =
                localStorage.getItem(
                    "papasmurfsMessages"
                );


            let messages = [];


            if (storedMessages) {

                messages =
                    JSON.parse(
                        storedMessages
                    );
            }


            messages.push(
                contactEntry
            );


            localStorage.setItem(
                "papasmurfsMessages",
                JSON.stringify(
                    messages
                )
            );


            /* SHOW SUBMITTED DETAILS */

            confirmationName.textContent =
                name;

            confirmationEmail.textContent =
                email;

            confirmationSubject.textContent =
                subject;

            confirmationMessage.textContent =
                message;


            /* OPEN BOOTSTRAP CONFIRMATION POPUP */

            const confirmationModalElement =
                document.querySelector(
                    "#contactConfirmationModal"
                );


            const confirmationModal =
                new bootstrap.Modal(
                    confirmationModalElement
                );


            confirmationModal.show();


            /* CLEAR FORM */

            contactForm.reset();

        }
    );
}
