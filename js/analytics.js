/* ==================================================
   PAPASMURFS MIDTERM
   Analytics Dashboard
================================================== */


/* ---------- LOAD TASK DATA ---------- */

const storedTasks =
    localStorage.getItem(
        "papasmurfsTasks"
    );


let tasks = [];


if (storedTasks) {

    tasks =
        JSON.parse(
            storedTasks
        );
}


/* ---------- DOM ELEMENTS ---------- */

const analyticsTotalTasks =
    document.querySelector(
        "#analyticsTotalTasks"
    );

const completionRate =
    document.querySelector(
        "#completionRate"
    );

const pendingPayout =
    document.querySelector(
        "#pendingPayout"
    );

const completedPayout =
    document.querySelector(
        "#completedPayout"
    );

const averagePayout =
    document.querySelector(
        "#averagePayout"
    );

const boosterTableBody =
    document.querySelector(
        "#boosterTableBody"
    );

const deadlineList =
    document.querySelector(
        "#deadlineList"
    );


/* ==================================================
   SUMMARY STATISTICS
================================================== */

function displayAnalyticsSummary() {

    const total =
        tasks.length;


    const completedTasks =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Completed"
                );
            }
        );


    const pendingTasks =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Pending"
                );
            }
        );


    let rate = 0;


    if (total > 0) {

        rate =
            Math.round(
                (
                    completedTasks.length /
                    total
                ) * 100
            );
    }


    const pendingPayoutTotal =
        pendingTasks.reduce(
            function (sum, task) {

                return (
                    sum +
                    Number(
                        task.payout || 0
                    )
                );
            },
            0
        );


    const completedPayoutTotal =
        completedTasks.reduce(
            function (sum, task) {

                return (
                    sum +
                    Number(
                        task.payout || 0
                    )
                );
            },
            0
        );


    const allPayoutTotal =
        tasks.reduce(
            function (sum, task) {

                return (
                    sum +
                    Number(
                        task.payout || 0
                    )
                );
            },
            0
        );


    let averagePayoutValue = 0;


    if (total > 0) {

        averagePayoutValue =
            allPayoutTotal / total;
    }


    analyticsTotalTasks.textContent =
        total;

    completionRate.textContent =
        `${rate}%`;

    pendingPayout.textContent =
        `€${pendingPayoutTotal.toFixed(2)}`;

    completedPayout.textContent =
        `€${completedPayoutTotal.toFixed(2)}`;

    averagePayout.textContent =
        `€${averagePayoutValue.toFixed(2)}`;
}


displayAnalyticsSummary();


/* ==================================================
   STATUS CHART
================================================== */

function createStatusChart() {

    const canvas =
        document.querySelector(
            "#statusChart"
        );


    if (!canvas) {
        return;
    }


    const pending =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Pending"
                );
            }
        ).length;


    const completed =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Completed"
                );
            }
        ).length;


    new Chart(
        canvas,
        {

            type: "doughnut",

            data: {

                labels: [
                    "Pending",
                    "Completed"
                ],

                datasets: [

                    {

                        data: [
                            pending,
                            completed
                        ],

                        backgroundColor: [
                            "#ffc857",
                            "#28d17c"
                        ],

                        borderWidth: 0

                    }

                ]

            },


            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        labels: {

                            color: "#a7adbd"

                        }

                    }

                }

            }

        }
    );
}


createStatusChart();


/* ==================================================
   PRIORITY CHART
================================================== */

function createPriorityChart() {

    const canvas =
        document.querySelector(
            "#priorityChart"
        );


    if (!canvas) {
        return;
    }


    const high =
        tasks.filter(
            function (task) {

                return (
                    task.priority ===
                    "High"
                );
            }
        ).length;


    const medium =
        tasks.filter(
            function (task) {

                return (
                    task.priority ===
                    "Medium"
                );
            }
        ).length;


    const low =
        tasks.filter(
            function (task) {

                return (
                    task.priority ===
                    "Low"
                );
            }
        ).length;


    new Chart(
        canvas,
        {

            type: "bar",

            data: {

                labels: [
                    "High",
                    "Medium",
                    "Low"
                ],

                datasets: [

                    {

                        label:
                            "Number of Jobs",

                        data: [
                            high,
                            medium,
                            low
                        ],

                        backgroundColor: [
                            "#ff6767",
                            "#ffc857",
                            "#20e3ff"
                        ],

                        borderRadius: 6

                    }

                ]

            },


            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {

                            precision: 0,

                            color:
                                "#a7adbd"

                        },

                        grid: {

                            color:
                                "rgba(255,255,255,0.08)"

                        }

                    },


                    x: {

                        ticks: {

                            color:
                                "#a7adbd"

                        },

                        grid: {

                            display:
                                false

                        }

                    }

                },


                plugins: {

                    legend: {

                        display:
                            false

                    }

                }

            }

        }
    );
}


createPriorityChart();


/* ==================================================
   JOBS BY GAME CHART
================================================== */

function createGameChart() {

    const canvas =
        document.querySelector(
            "#gameChart"
        );


    if (!canvas) {
        return;
    }


    const leagueJobs =
        tasks.filter(
            function (task) {

                return (
                    task.game ===
                    "League of Legends"
                );
            }
        ).length;


    const csJobs =
        tasks.filter(
            function (task) {

                return (
                    task.game ===
                    "Counter-Strike 2"
                );
            }
        ).length;


    const fortniteJobs =
        tasks.filter(
            function (task) {

                return (
                    task.game ===
                    "Fortnite"
                );
            }
        ).length;


    const gtaJobs =
        tasks.filter(
            function (task) {

                return (
                    task.game ===
                    "GTA Online"
                );
            }
        ).length;


    new Chart(
        canvas,
        {

            type: "bar",

            data: {

                labels: [
                    "League",
                    "CS2",
                    "Fortnite",
                    "GTA Online"
                ],

                datasets: [

                    {

                        label:
                            "Boosting Jobs",

                        data: [
                            leagueJobs,
                            csJobs,
                            fortniteJobs,
                            gtaJobs
                        ],

                        backgroundColor: [
                            "#8b5cf6",
                            "#20e3ff",
                            "#ffc857",
                            "#28d17c"
                        ],

                        borderRadius: 6

                    }

                ]

            },


            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {

                            precision: 0,

                            color:
                                "#a7adbd"

                        },

                        grid: {

                            color:
                                "rgba(255,255,255,0.08)"

                        }

                    },


                    x: {

                        ticks: {

                            color:
                                "#a7adbd"

                        },

                        grid: {

                            display:
                                false

                        }

                    }

                },


                plugins: {

                    legend: {

                        display:
                            false

                    }

                }

            }

        }
    );
}


createGameChart();


/* ==================================================
   BOOSTER PERFORMANCE TABLE
================================================== */

function displayBoosterPerformance() {

    const boosters = [
        "Alex",
        "Maya",
        "Leo",
        "Niko"
    ];


    boosterTableBody.innerHTML =
        "";


    boosters.forEach(
        function (boosterName) {

            const boosterTasks =
                tasks.filter(
                    function (task) {

                        return (
                            task.booster ===
                            boosterName
                        );
                    }
                );


            const pending =
                boosterTasks.filter(
                    function (task) {

                        return (
                            task.status ===
                            "Pending"
                        );
                    }
                ).length;


            const completed =
                boosterTasks.filter(
                    function (task) {

                        return (
                            task.status ===
                            "Completed"
                        );
                    }
                );


            const earnedPayout =
                completed.reduce(
                    function (sum, task) {

                        return (
                            sum +
                            Number(
                                task.payout || 0
                            )
                        );
                    },
                    0
                );


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>

                    <span class="booster-label">
                        ${boosterName}
                    </span>

                </td>

                <td>
                    ${boosterTasks.length}
                </td>

                <td>
                    ${pending}
                </td>

                <td>
                    ${completed.length}
                </td>

                <td>

                    <strong>
                        €${earnedPayout.toFixed(2)}
                    </strong>

                </td>

            `;


            boosterTableBody.appendChild(
                row
            );

        }
    );
}


displayBoosterPerformance();


/* ==================================================
   UPCOMING DEADLINES
================================================== */

function formatAnalyticsDate(
    dateString
) {

    const parts =
        dateString.split("-");


    const date =
        new Date(
            Number(parts[0]),
            Number(parts[1]) - 1,
            Number(parts[2])
        );


    return date.toLocaleDateString(
        "en-GB",
        {

            day: "numeric",

            month: "short",

            year: "numeric"

        }
    );
}


function displayUpcomingDeadlines() {

    const pendingTasks =
        tasks
            .filter(
                function (task) {

                    return (
                        task.status ===
                        "Pending"
                    );
                }
            )
            .sort(
                function (
                    firstTask,
                    secondTask
                ) {

                    return (
                        new Date(
                            firstTask.dueDate
                        ) -
                        new Date(
                            secondTask.dueDate
                        )
                    );
                }
            );


    deadlineList.innerHTML =
        "";


    if (
        pendingTasks.length === 0
    ) {

        deadlineList.innerHTML = `

            <div class="deadline-card">

                <p class="mb-0">
                    No pending jobs.
                </p>

            </div>
        `;

        return;
    }


    pendingTasks
        .slice(0, 5)
        .forEach(
            function (task) {

                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "deadline-card";


                card.innerHTML = `

                    <div>

                        <span class="game-label">
                            ${task.game}
                        </span>

                        <h3>
                            ${task.name}
                        </h3>

                        <p>
                            Assigned to
                            <strong>
                                ${task.booster}
                            </strong>
                        </p>

                    </div>


                    <div class="deadline-info">

                        <span>
                            ${formatAnalyticsDate(
                                task.dueDate
                            )}
                        </span>

                        <strong>
                            €${Number(
                                task.payout || 0
                            ).toFixed(2)}
                        </strong>

                    </div>

                `;


                deadlineList.appendChild(
                    card
                );

            }
        );
}


displayUpcomingDeadlines();
