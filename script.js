// 1. Точное расписание звонков с 1 по 8 урок
const bells = [
    { num: 1, start: "08:00", end: "08:40" },
    { num: 2, start: "08:50", end: "09:30" },
    { num: 3, start: "09:40", end: "10:20" },
    { num: 4, start: "10:50", end: "11:30" },
    { num: 5, start: "11:50", end: "12:30" },
    { num: 6, start: "12:40", end: "13:20" },
    { num: 7, start: "13:30", end: "14:10" },
    { num: 8, start: "14:20", end: "15:00" }
];

// 2. Расписание уроков по дням недели
const scheduleData = {
    mon: ["1. Алгебра (каб. 302)", "2. Физика (каб. 210)", "3. Русский язык (каб. 105)", "4. История (каб. 204)"],
    tue: ["1. Информатика (каб. 401)", "2. Геометрия (каб. 302)", "3. Английский язык (каб. 110)", "4. Биология (каб. 312)"],
    wed: ["1. Физика (каб. 210)", "2. Алгебра (каб. 302)", "3. Литература (каб. 105)", "4. Физкультура (спортзал)"],
    thu: ["1. География (каб. 208)", "2. Русский язык (каб. 105)", "3. Информатика (каб. 401)", "4. Обществознание (каб. 204)"],
    fri: ["1. Геометрия (каб. 302)", "2. Английский язык (каб. 110)", "3. Биология (каб. 312)", "4. ОБЗР (каб. 102)"]
};

// 3. Домашние задания
const homeworkData = [
    { subject: "Алгебра", task: "№ 412, 415 (а, б) в тетради" },
    { subject: "Физика", task: "§ 24, ответить на вопросы после параграфа" },
    { subject: "Информатика", task: "Доделать проект сайта класса" },
    { subject: "Русский язык", task: "Упражнение 184, повторить правило" }
];

// Переключение верхних фреймов (экранов)
function openTab(frameId, clickedBtn) {
    document.querySelectorAll('.page-frame').forEach(frame => {
        frame.classList.remove('active');
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(frameId).classList.add('active');
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
}

// Логика виджета звонков
function timeToSec(str) {
    const [h, m] = str.split(':').map(Number);
    return h * 3600 + m * 60;
}

function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateBell() {
    const now = new Date();
    const statusEl = document.getElementById('lesson-status');
    const timerEl = document.getElementById('lesson-timer');
    const dotEl = document.getElementById('status-dot');

    if (now.getDay() === 0) {
        statusEl.textContent = "Сегодня выходной";
        timerEl.textContent = "Отдых";
        dotEl.className = "status-dot";
        return;
    }

    const cur = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const first = timeToSec(bells[0].start);
    const last = timeToSec(bells[bells.length - 1].end);

    if (cur < first) {
        statusEl.textContent = "До 1-го урока осталось:";
        timerEl.textContent = formatSec(first - cur);
        dotEl.className = "status-dot break";
        return;
    }

    if (cur >= last) {
        statusEl.textContent = "Уроки на сегодня закончились (8/8)";
        timerEl.textContent = "Домой";
        dotEl.className = "status-dot";
        return;
    }

    for (let i = 0; i < bells.length; i++) {
        const s = timeToSec(bells[i].start);
        const e = timeToSec(bells[i].end);

        if (cur >= s && cur < e) {
            statusEl.textContent = `Идёт ${bells[i].num}-й урок (до звонка):`;
            timerEl.textContent = formatSec(e - cur);
            dotEl.className = "status-dot active";
            return;
        }

        if (i < bells.length - 1) {
            const nextS = timeToSec(bells[i + 1].start);
            if (cur >= e && cur < nextS) {
                statusEl.textContent = `Перемена перед ${bells[i + 1].num}-м уроком:`;
                timerEl.textContent = formatSec(nextS - cur);
                dotEl.className = "status-dot break";
                return;
            }
        }
    }
}

// Переключение дней недели
function showSchedule(day, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.getElementById('schedule-box').innerHTML = scheduleData[day].map(l => `<p style="margin: 5px 0;">${l}</p>`).join('');
}

// Фильтр ДЗ
function filterHomework() {
    const val = document.getElementById('subject-filter').value;
    const list = val === 'all' ? homeworkData : homeworkData.filter(i => i.subject === val);
    document.getElementById('homework-box').innerHTML = list.map(i => `
        <div class="card">
            <h3>${i.subject}</h3>
            <p style="margin-top: 6px;">${i.task}</p>
        </div>
    `).join('');
}

// Запуск при открытии сайта
document.addEventListener("DOMContentLoaded", () => {
    showSchedule('mon');
    filterHomework();
    setInterval(updateBell, 1000);
    updateBell();
});
