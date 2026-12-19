javascript
// Данные расписания
const scheduleData = {
    mon: ["1. 08:30–09:15 — Алгебра (каб. 302)", "2. 09:25–10:10 — Физика (каб. 210)", "3. 10:25–11:10 — Русский язык (каб. 105)"],
    tue: ["1. 08:30–09:15 — Информатика (каб. 401)", "2. 09:25–10:10 — Геометрия (каб. 302)", "3. 10:25–11:10 — История (каб. 204)"],
    wed: ["1. 08:30–09:15 — Биология (каб. 312)", "2. 09:25–10:10 — Английский язык (каб. 110)", "3. 10:25–11:10 — Физкультура (спортзал)"]
};

// Данные домашних заданий
const homeworkData = [
    { subject: "Алгебра", task: "№ 412, 415 (а, б) в тетради" },
    { subject: "Физика", task: "Параграф 24, решить задачи на силу упругости" },
    { subject: "Информатика", task: "Доделать верстку главной страницы сайта" }
];

// Функция переключения расписания
function showSchedule(day) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const list = scheduleData[day].map(lesson => `<p style="margin: 5px 0;">${lesson}</p>`).join('');
    document.getElementById('schedule-content').innerHTML = list;
}

// Функция вывода и фильтрации ДЗ
function filterHomework() {
    const selected = document.getElementById('subject-filter').value;
    const container = document.getElementById('homework-list');
    
    const filtered = selected === 'all' 
        ? homeworkData 
        : homeworkData.filter(item => item.subject === selected);

    container.innerHTML = filtered.map(item => `
        <div class="card">
            <h3>${item.subject}</h3>
            <p>${item.task}</p>
        </div>
    `).join('');
}

// Запуск при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('schedule-content').innerHTML = scheduleData.mon.map(l => `<p style="margin: 5px 0;">${l}</p>`).join('');
    filterHomework();
});
