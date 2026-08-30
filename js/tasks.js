/* ==================================================
   PAPASMURFS MIDTERM
   Boosting Task Management
================================================== */


/* ---------- DOM ELEMENTS ---------- */

const taskForm =
    document.querySelector("#taskForm");

const taskGameInput =
    document.querySelector("#taskGame");

const taskNameInput =
    document.querySelector("#taskName");

const taskBoosterInput =
    document.querySelector("#taskBooster");

const taskPayoutInput =
    document.querySelector("#taskPayout");

const taskDescriptionInput =
    document.querySelector("#taskDescription");

const dueDateInput =
    document.querySelector("#dueDate");

const taskPriorityInput =
    document.querySelector("#taskPriority");


const taskTableBody =
    document.querySelector("#taskTableBody");


const totalTasksElement =
    document.querySelector("#totalTasks");

const pendingTasksElement =
    document.querySelector("#pendingTasks");

const completedTasksElement =
    document.querySelector("#completedTasks");

const totalPayoutElement =
    document.querySelector("#totalPayout");


const statusFilter =
    document.querySelector("#statusFilter");

const priorityFilter =
    document.querySelector("#priorityFilter");

const sortTasks =
    document.querySelector("#sortTasks");


const submitTaskButton =
    document.querySelector("#submitTaskButton");

const cancelEditButton =
    document.querySelector("#cancelEditButton");

const formTitle =
    document.querySelector("#formTitle");


const dateButtons =
    document.querySelectorAll(".date-button");


/* ---------- TASK DATA ---------- */

let tasks = [];

let editingTaskId = null;


const storedTasks =
    localStorage.getItem("papasmurfsTasks");


if (storedTasks) {
    tasks = JSON.parse(storedTasks);
}


/* ---------- DATE HELPERS ---------- */

function getLocalDateString(date) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;
}


dueDateInput.min =
    getLocalDateString(new Date());


/* ---------- QUICK DEADLINE BUTTONS ---------- */

dateButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const daysToAdd =
                Number(button.dataset.days);

            const selectedDate =
                new Date();

            selectedDate.setDate(
                selectedDate.getDate() +
                daysToAdd
            );

            dueDateInput.value =
                getLocalDateString(
                    selectedDate
                );
        }
    );

});


/* ---------- FORMAT DEADLINE ---------- */

function formatDate(dateString) {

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


/* ---------- SAVE TASKS ---------- */

function saveTasks() {

    localStorage.setItem(
        "papasmurfsTasks",
        JSON.stringify(tasks)
    );
}


/* ---------- ACTIVITY ---------- */

function addActivity(
    title,
    description
) {

    const storedActivities =
        localStorage.getItem(
            "papasmurfsActivities"
        );


    let activities = [];


    if (storedActivities) {

        activities =
            JSON.parse(
                storedActivities
            );
    }


    const activity = {

        title: title,

        description: description,

        time:
            new Date().toLocaleString()

    };


    activities.unshift(activity);


    activities =
        activities.slice(0, 10);


    localStorage.setItem(
        "papasmurfsActivities",
        JSON.stringify(activities)
    );
}


/* ---------- ADD / UPDATE TASK ---------- */

taskForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const game =
            taskGameInput.value;

        const taskName =
            taskNameInput.value.trim();

        const booster =
            taskBoosterInput.value;

        const payout =
            Number(
                taskPayoutInput.value
            );

        const description =
            taskDescriptionInput.value.trim();

        const dueDate =
            dueDateInput.value;

        const priority =
            taskPriorityInput.value;


        if (
            game === "" ||
            taskName === "" ||
            booster === "" ||
            payout <= 0 ||
            description === "" ||
            dueDate === "" ||
            priority === ""
        ) {

            alert(
                "Please complete all task fields."
            );

            return;
        }


        if (
            dueDate <
            getLocalDateString(
                new Date()
            )
        ) {

            alert(
                "The deadline cannot be in the past."
            );

            return;
        }


        if (editingTaskId === null) {

            const newTask = {

                id: Date.now(),

                game: game,

                name: taskName,

                booster: booster,

                payout: payout,

                description: description,

                dueDate: dueDate,

                priority: priority,

                status: "Pending"

            };


            tasks.push(newTask);


            addActivity(
                "Boosting task added",
                `${taskName} was assigned to ${booster}.`
            );

        } else {

            const taskToUpdate =
                tasks.find(
                    function (task) {

                        return (
                            task.id ===
                            editingTaskId
                        );
                    }
                );


            if (taskToUpdate) {

                taskToUpdate.game =
                    game;

                taskToUpdate.name =
                    taskName;

                taskToUpdate.booster =
                    booster;

                taskToUpdate.payout =
                    payout;

                taskToUpdate.description =
                    description;

                taskToUpdate.dueDate =
                    dueDate;

                taskToUpdate.priority =
                    priority;


                addActivity(
                    "Boosting task edited",
                    `${taskName} was updated.`
                );
            }


            editingTaskId = null;


            submitTaskButton.textContent =
                "Add Boosting Task";

            formTitle.textContent =
                "Create Boosting Task";

            cancelEditButton.classList.add(
                "d-none"
            );
        }


        saveTasks();

        taskForm.reset();

        renderTasks();
    }
);


/* ---------- RENDER TASKS ---------- */

function renderTasks() {

    let visibleTasks =
        [...tasks];


    const selectedStatus =
        statusFilter.value;


    if (selectedStatus !== "All") {

        visibleTasks =
            visibleTasks.filter(
                function (task) {

                    return (
                        task.status ===
                        selectedStatus
                    );
                }
            );
    }


    const selectedPriority =
        priorityFilter.value;


    if (selectedPriority !== "All") {

        visibleTasks =
            visibleTasks.filter(
                function (task) {

                    return (
                        task.priority ===
                        selectedPriority
                    );
                }
            );
    }


    const selectedSort =
        sortTasks.value;


    if (selectedSort === "Name") {

        visibleTasks.sort(
            function (
                firstTask,
                secondTask
            ) {

                return (
                    firstTask.name.localeCompare(
                        secondTask.name
                    )
                );
            }
        );
    }


    if (selectedSort === "Date") {

        visibleTasks.sort(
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
    }


    if (selectedSort === "Payout") {

        visibleTasks.sort(
            function (
                firstTask,
                secondTask
            ) {

                return (
                    Number(
                        secondTask.payout || 0
                    ) -
                    Number(
                        firstTask.payout || 0
                    )
                );
            }
        );
    }


    taskTableBody.innerHTML = "";


    if (visibleTasks.length === 0) {

        taskTableBody.innerHTML = `
            <tr>
                <td
                    colspan="9"
                    class="text-center"
                >
                    No tasks match the selected filters.
                </td>
            </tr>
        `;


        updateSummary();

        return;
    }


    visibleTasks.forEach(
        function (task) {

            const row =
                document.createElement(
                    "tr"
                );


            let priorityClass = "";


            if (task.priority === "High") {

                priorityClass =
                    "priority-high";
            }


            if (
                task.priority ===
                "Medium"
            ) {

                priorityClass =
                    "priority-medium";
            }


            if (task.priority === "Low") {

                priorityClass =
                    "priority-low";
            }


            let statusClass =
                "status-pending-task";


            if (
                task.status ===
                "Completed"
            ) {

                statusClass =
                    "status-completed-task";
            }


            const payout =
                Number(
                    task.payout || 0
                );


            row.innerHTML = `

                <td>
                    <span class="game-label">
                        ${task.game || "Other"}
                    </span>
                </td>

                <td>
                    <strong>
                        ${task.name}
                    </strong>
                </td>

                <td>
                    <span class="booster-label">
                        ${task.booster || "Unassigned"}
                    </span>
                </td>

                <td>
                    ${task.description}
                </td>

                <td>
                    ${formatDate(task.dueDate)}
                </td>

                <td>
                    <strong>
                        €${payout.toFixed(2)}
                    </strong>
                </td>

                <td>

                    <span
                        class="priority-badge ${priorityClass}"
                    >
                        ${task.priority}
                    </span>

                </td>

                <td>

                    <span
                        class="task-status ${statusClass}"
                    >
                        ${task.status}
                    </span>

                </td>

                <td>

                    <div class="task-actions">

                        <button
                            class="btn btn-sm btn-success complete-button"
                            data-id="${task.id}"
                        >
                            ${
                                task.status ===
                                "Completed"
                                    ? "Reopen"
                                    : "Complete"
                            }
                        </button>

                        <button
                            class="btn btn-sm btn-warning edit-button"
                            data-id="${task.id}"
                        >
                            Edit
                        </button>

                        <button
                            class="btn btn-sm btn-danger delete-button"
                            data-id="${task.id}"
                        >
                            Delete
                        </button>

                    </div>

                </td>
            `;


            taskTableBody.appendChild(
                row
            );
        }
    );


    connectTaskButtons();

    updateSummary();
}


/* ---------- BUTTON EVENTS ---------- */

function connectTaskButtons() {

    const completeButtons =
        document.querySelectorAll(
            ".complete-button"
        );

    const editButtons =
        document.querySelectorAll(
            ".edit-button"
        );

    const deleteButtons =
        document.querySelectorAll(
            ".delete-button"
        );


    completeButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    completeTask(
                        Number(
                            button.dataset.id
                        )
                    );
                }
            );
        }
    );


    editButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    editTask(
                        Number(
                            button.dataset.id
                        )
                    );
                }
            );
        }
    );


    deleteButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    deleteTask(
                        Number(
                            button.dataset.id
                        )
                    );
                }
            );
        }
    );
}


/* ---------- COMPLETE TASK ---------- */

function completeTask(taskId) {

    const task =
        tasks.find(
            function (currentTask) {

                return (
                    currentTask.id ===
                    taskId
                );
            }
        );


    if (!task) {
        return;
    }


    if (
        task.status ===
        "Completed"
    ) {

        task.status =
            "Pending";


        addActivity(
            "Task reopened",
            `${task.name} was returned to the pending queue.`
        );

    } else {

        task.status =
            "Completed";


        addActivity(
            "Task completed",
            `${task.booster || "A booster"} completed ${task.name}.`
        );
    }


    saveTasks();

    renderTasks();
}


/* ---------- EDIT TASK ---------- */

function editTask(taskId) {

    const task =
        tasks.find(
            function (currentTask) {

                return (
                    currentTask.id ===
                    taskId
                );
            }
        );


    if (!task) {
        return;
    }


    taskGameInput.value =
        task.game || "";

    taskNameInput.value =
        task.name;

    taskBoosterInput.value =
        task.booster || "";

    taskPayoutInput.value =
        task.payout || "";

    taskDescriptionInput.value =
        task.description;

    dueDateInput.value =
        task.dueDate;

    taskPriorityInput.value =
        task.priority;


    editingTaskId =
        task.id;


    submitTaskButton.textContent =
        "Update Boosting Task";

    formTitle.textContent =
        "Edit Boosting Task";


    cancelEditButton.classList.remove(
        "d-none"
    );


    window.scrollTo({
        top: 250,
        behavior: "smooth"
    });
}


/* ---------- CANCEL EDIT ---------- */

cancelEditButton.addEventListener(
    "click",
    function () {

        editingTaskId =
            null;


        taskForm.reset();


        submitTaskButton.textContent =
            "Add Boosting Task";

        formTitle.textContent =
            "Create Boosting Task";


        cancelEditButton.classList.add(
            "d-none"
        );
    }
);


/* ---------- DELETE TASK ---------- */

function deleteTask(taskId) {

    const task =
        tasks.find(
            function (currentTask) {

                return (
                    currentTask.id ===
                    taskId
                );
            }
        );


    if (!task) {
        return;
    }


    const confirmed =
        confirm(
            `Delete the task "${task.name}"?`
        );


    if (!confirmed) {
        return;
    }


    tasks =
        tasks.filter(
            function (currentTask) {

                return (
                    currentTask.id !==
                    taskId
                );
            }
        );


    addActivity(
        "Task deleted",
        `${task.name} was removed from the task queue.`
    );


    saveTasks();

    renderTasks();
}


/* ---------- SUMMARY ---------- */

function updateSummary() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Completed"
                );
            }
        ).length;


    const pending =
        total - completed;


    const totalPayout =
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


    totalTasksElement.textContent =
        total;

    pendingTasksElement.textContent =
        pending;

    completedTasksElement.textContent =
        completed;

    totalPayoutElement.textContent =
        `€${totalPayout.toFixed(2)}`;
}


/* ---------- FILTER EVENTS ---------- */

statusFilter.addEventListener(
    "change",
    renderTasks
);

priorityFilter.addEventListener(
    "change",
    renderTasks
);

sortTasks.addEventListener(
    "change",
    renderTasks
);


/* ---------- INITIAL DISPLAY ---------- */

renderTasks();
