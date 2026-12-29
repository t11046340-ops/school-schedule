
const lessons = [
    { day: "Дүйсенбі", subject: "Математика", room: "101", start: "09:00" },
    { day: "Дүйсенбі", subject: "Қазақ тілі", room: "204", start: "10:00" },
    { day: "Сейсенбі", subject: "Информатика", room: "305", start: "09:00" },
    { day: "Сәрсенбі", subject: "Ағылшын тілі", room: "202", start: "11:00" },
    { day: "Бейсенбі", subject: "Физика", room: "103", start: "09:00" },
    { day: "Жұма", subject: "Тарих", room: "201", start: "10:00" }
];

const lessonList = document.getElementById("lessonList");
const emptyMessage = document.getElementById("emptyMessage");
const modal = document.getElementById("lessonModal");
const form = document.getElementById("lessonForm");

const days = [
    "Дүйсенбі",
    "Сейсенбі",
    "Сәрсенбі",
    "Бейсенбі",
    "Жұма",
    "Сенбі"
];

function renderLessons() {
    lessonList.innerHTML = "";

    lessons.sort((a, b) => {
        const dayDifference = days.indexOf(a.day) - days.indexOf(b.day);
        return dayDifference || a.start.localeCompare(b.start);
    });

    emptyMessage.style.display = lessons.length ? "none" : "block";

    lessons.forEach((lesson, index) => {
        const row = document.createElement("tr");

        const dayCell = document.createElement("td");
        const dayBadge = document.createElement("span");
        dayBadge.className = "day-badge";
        dayBadge.textContent = lesson.day;
        dayCell.appendChild(dayBadge);

        const subjectCell = document.createElement("td");
        subjectCell.textContent = lesson.subject;

        const roomCell = document.createElement("td");
        roomCell.textContent = lesson.room;

        const startCell = document.createElement("td");
        startCell.textContent = lesson.start;

        const durationCell = document.createElement("td");
        durationCell.textContent = "35 минут";

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Өшіру";

        deleteButton.addEventListener("click", () => {
            lessons.splice(index, 1);
            renderLessons();
        });

        actionCell.appendChild(deleteButton);

        row.append(
            dayCell,
            subjectCell,
            roomCell,
            startCell,
            durationCell,
            actionCell
        );

        lessonList.appendChild(row);
    });
}

document.getElementById("addLessonBtn").addEventListener("click", () => {
    modal.classList.add("show");
});

document.getElementById("cancelBtn").addEventListener("click", () => {
    modal.classList.remove("show");
    form.reset();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const newLesson = {
        day: document.getElementById("day").value,
        subject: document.getElementById("subject").value.trim(),
        room: document.getElementById("room").value.trim(),
        start: document.getElementById("start").value
    };

    if (!newLesson.subject || !newLesson.room || !newLesson.start) {
        return;
    }

    lessons.push(newLesson);

    renderLessons();
    form.reset();
    modal.classList.remove("show");
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("show");
        form.reset();
    }
});

renderLessons();
