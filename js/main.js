/* ==================================================
   PAPASMURFS MIDTERM
   Shared JavaScript
================================================== */


/* ---------- DARK MODE ---------- */

const darkModeButton = document.querySelector("#darkModeButton");

const savedTheme = localStorage.getItem("papasmurfsTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");

    if (darkModeButton) {
        darkModeButton.textContent = "Dark Mode";
    }
} else {
    if (darkModeButton) {
        darkModeButton.textContent = "Light Mode";
    }
}


if (darkModeButton) {
    darkModeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const lightModeEnabled =
            document.body.classList.contains("light-mode");

        if (lightModeEnabled) {
            localStorage.setItem("papasmurfsTheme", "light");
            darkModeButton.textContent = "Dark Mode";
        } else {
            localStorage.setItem("papasmurfsTheme", "dark");
            darkModeButton.textContent = "Light Mode";
        }

    });
}


/* ---------- LATEST ACTIVITY ---------- */

const latestActivityContainer =
    document.querySelector("#latestActivity");


function displayLatestActivity() {

    if (!latestActivityContainer) {
        return;
    }

    const storedActivities =
        localStorage.getItem("papasmurfsActivities");

    let activities = [];

    if (storedActivities) {
        activities = JSON.parse(storedActivities);
    }


    if (activities.length === 0) {

        latestActivityContainer.innerHTML = `
            <div class="activity-item">
                <div>
                    <strong>No activity yet</strong>
                    <p>
                        Add or update a task and the latest activity
                        will appear here.
                    </p>
                </div>
            </div>
        `;

        return;
    }


    latestActivityContainer.innerHTML = "";


    activities
        .slice(0, 5)
        .forEach(function (activity) {

            const activityElement =
                document.createElement("div");

            activityElement.className = "activity-item";

            activityElement.innerHTML = `
                <div>
                    <strong>${activity.title}</strong>
                    <p>${activity.description}</p>
                </div>

                <span class="activity-time">
                    ${activity.time}
                </span>
            `;

            latestActivityContainer.appendChild(
                activityElement
            );
        });
}


displayLatestActivity();


/* ---------- PUBLIC API ---------- */

const quoteText =
    document.querySelector("#quoteText");

const quoteAuthor =
    document.querySelector("#quoteAuthor");

const newQuoteButton =
    document.querySelector("#newQuoteButton");


async function loadQuote() {

    if (!quoteText || !quoteAuthor) {
        return;
    }

    quoteText.textContent =
        "Loading motivational quote...";

    quoteAuthor.textContent = "";


    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Could not load quote.");
        }


        const data = await response.json();


        quoteText.textContent =
            `"${data.quote}"`;

        quoteAuthor.textContent =
            `— ${data.author}`;


    } catch (error) {

        quoteText.textContent =
            "\"Success is built one task at a time.\"";

        quoteAuthor.textContent =
            "— Papasmurfs Team";
    }
}


if (newQuoteButton) {
    newQuoteButton.addEventListener(
        "click",
        loadQuote
    );
}


loadQuote();
