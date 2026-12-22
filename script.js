function showSchedule(day, clickedBtn) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');
    
    const list = scheduleData[day].map(lesson => `<p style="margin: 6px 0;">${lesson}</p>`).join('');
    document.getElementById('schedule-content').innerHTML = list;
}
