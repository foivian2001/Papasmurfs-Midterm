/* ==================================================
   PAPASMURFS MIDTERM
   Booster Application
================================================== */


/* ---------- DOM ELEMENTS ---------- */

const boosterApplicationForm =
    document.querySelector(
        "#boosterApplicationForm"
    );

const applicantName =
    document.querySelector(
        "#applicantName"
    );

const applicantSurname =
    document.querySelector(
        "#applicantSurname"
    );

const applicantAge =
    document.querySelector(
        "#applicantAge"
    );

const applicantGender =
    document.querySelector(
        "#applicantGender"
    );

const applicantEmail =
    document.querySelector(
        "#applicantEmail"
    );

const applicantGame =
    document.querySelector(
        "#applicantGame"
    );

const applicantAccount =
    document.querySelector(
        "#applicantAccount"
    );

const applicationSuccess =
    document.querySelector(
        "#applicationSuccess"
    );

const applicationSuccessText =
    document.querySelector(
        "#applicationSuccessText"
    );


/* ---------- APPLICATION SUBMISSION ---------- */

if (boosterApplicationForm) {

    boosterApplicationForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                applicantName.value.trim();

            const surname =
                applicantSurname.value.trim();

            const age =
                Number(
                    applicantAge.value
                );

            const gender =
                applicantGender.value;

            const email =
                applicantEmail.value.trim();

            const game =
                applicantGame.value;

            const account =
                applicantAccount.value.trim();


            if (
                name === "" ||
                surname === "" ||
                age < 18 ||
                gender === "" ||
                email === "" ||
                game === "" ||
                account === ""
            ) {

                alert(
                    "Please complete all application fields correctly."
                );

                return;
            }


            const application = {

                id: Date.now(),

                name: name,

                surname: surname,

                age: age,

                gender: gender,

                email: email,

                game: game,

                account: account

            };


            const storedApplications =
                localStorage.getItem(
                    "papasmurfsApplications"
                );


            let applications = [];


            if (storedApplications) {

                applications =
                    JSON.parse(
                        storedApplications
                    );
            }


            applications.push(
                application
            );


            localStorage.setItem(
                "papasmurfsApplications",
                JSON.stringify(
                    applications
                )
            );


            boosterApplicationForm.classList.add(
                "d-none"
            );


            applicationSuccess.classList.remove(
                "d-none"
            );


            applicationSuccessText.textContent =
                `${name} ${surname}, your application for ${game} has been submitted successfully. We will review the account "${account}".`;

        }
    );
}
