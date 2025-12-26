const initialTournaments = [
    { id: 1, location: 'Новокузнецк', place: '2 место', date: '2024-06-15', participants: 64 },
    { id: 2, location: 'Красноярск', place: '3 место', date: '2024-02-08', participants: 53 },
    { id: 3, location: 'Пермь', place: '1 место', date: '2024-01-07', participants: 32 },
    { id: 4, location: 'Ханты-Мансийск', place: '2 место', date: '2024-10-25', participants: 58 }
];

document.addEventListener('DOMContentLoaded', function () {
    loadTournaments();
    document.getElementById('tournamentForm').addEventListener('submit', function (e) {
        e.preventDefault();
        addTournament();
    });
});

function validateForm() {
    const location = document.getElementById('location').value.trim();
    const place = document.getElementById('place').value.trim();
    const date = document.getElementById('date').value;
    const participants = document.getElementById('participants').value;

    const errorMsg = document.getElementById('errorMessage');
    const successMsg = document.getElementById('successMessage');

    document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    errorMsg.style.display = 'none';
    successMsg.style.display = 'none';

    let isValid = true;
    let errors = [];

    if (!location) {
        errors.push('Место проведения обязательно');
        document.getElementById('location').classList.add('error');
        isValid = false;
    }
    if (!place) {
        errors.push('Занятое место обязательно');
        document.getElementById('place').classList.add('error');
        isValid = false;
    }
    if (!date) {
        errors.push('Дата проведения обязательна');
        document.getElementById('date').classList.add('error');
        isValid = false;
    }
    if (!participants || participants < 1) {
        errors.push('Количество участников должно быть больше 0');
        document.getElementById('participants').classList.add('error');
        isValid = false;
    }

    if (!isValid) {
        errorMsg.textContent = errors.join(', ');
        errorMsg.style.display = 'block';
    }
    return isValid;
}

function addTournament() {
    if (!validateForm()) return;

    const location = document.getElementById('location').value.trim();
    const place = document.getElementById('place').value.trim();
    const date = document.getElementById('date').value;
    const participants = parseInt(document.getElementById('participants').value);

    const tournament = { id: Date.now(), location, place, date, participants };
    const tournaments = getTournaments();
    tournaments.push(tournament);
    saveTournaments(tournaments);
    renderTable(tournaments);
    document.getElementById('tournamentForm').reset();

    const successMsg = document.getElementById('successMessage');
    successMsg.textContent = 'Турнир успешно добавлен!';
    successMsg.style.display = 'block';

    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 3000);
}

function deleteTournament(id) {
    let tournaments = getTournaments();
    tournaments = tournaments.filter(t => t.id != id);
    saveTournaments(tournaments);
    renderTable(tournaments);
}

function getTournaments() {
    const saved = localStorage.getItem('tournaments');
    let tournaments = saved ? JSON.parse(saved) : [];
    if (tournaments.length === 0) {
        tournaments = [...initialTournaments];
        saveTournaments(tournaments);
    }
    return tournaments;
}

function saveTournaments(tournaments) {
    localStorage.setItem('tournaments', JSON.stringify(tournaments));
}

function renderTable(tournaments) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    tournaments.forEach(tournament => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tournament.location}</td>
            <td>${tournament.place}</td>
            <td>${tournament.date.split('-').reverse().join('.')}</td>
            <td>${tournament.participants}</td>
            <td><button class="delete" onclick="deleteTournament(${tournament.id})">Удалить</button></td>
        `;
        tbody.appendChild(row);
    });
}

function loadTournaments() {
    const tournaments = getTournaments();
    renderTable(tournaments);
}

const sliderLineElement = document.getElementById('slider_line');
const nextBtnElement = document.getElementById('next-btn');
const pervBtnElement = document.getElementById('prev-btn');

const SLIDE_WIDTH = 500;
const SLIDES_COUNT = 4;

let currentSlide = 0;

const getTemplate = (url) => {
    return `
    <img 
    src ="${url}"
    alt =""
    />
    `
}
const render = () => {
    sliderLineElement.innerHTML = SLIDES_COUNT.map((slide) => getTemplate(slide)).join(' ');
}

const next = () => {
    currentSlide++;

    if (currentSlide == SLIDES_COUNT) {
        currentSlide = 0
    }

    sliderLineElement.style.left = `-${SLIDE_WIDTH * currentSlide}px`;
}

const back = () => {
    currentSlide--;

    if (currentSlide == -1) {
        currentSlide = SLIDES_COUNT - 1;
    }

    sliderLineElement.style.left = `-${SLIDE_WIDTH * currentSlide}px`;

}
nextBtnElement.onclick = next;
pervBtnElement.onclick = back;
render();

setInterval(next, 5000)