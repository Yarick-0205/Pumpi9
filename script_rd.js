// Список радиостанций (можно добавить свои)
const radioStations = [
    {
        id: 1,
        name: "Европа Плюс",
        frequency: "FM 106.2",
        url: "https://ep128.hostingradio.ru:8030/ep128",
        genre: "Поп-музыка"
    },
    {
        id: 2,
        name: "Авторадио",
        frequency: "FM 90.8",
        url: "https://pub0301.101.ru:8443/stream/air/mp3/256/219",
        genre: "Русская музыка"
    },
    {
        id: 3,
        name: "Ретро FM",
        frequency: "FM 88.3",
        url: "https://retro.hostingradio.ru:8014/retro256.mp3",
        genre: "Ретро"
    },
    {
        id: 4,
        name: "Дорожное радио",
        frequency: "FM 96.0",
        url: "https://dorognoe.hostingradio.ru:8000/dorognoe",
        genre: "Русские хиты"
    },
    {
        id: 5,
        name: "Радио ENERGY",
        frequency: "FM 105.7",
        url: "https://pub0301.101.ru:8443/stream/air/mp3/256/100",
        genre: "Танцевальная"
    },
    {
        id: 6,
        name: "Наше радио",
        frequency: "FM 101.7",
        url: "https://nashe1.hostingradio.ru/nashe-256",
        genre: "Русский рок"
    },
    {
        id: 7,
        name: "Радио Jazz",
        frequency: "FM 89.1",
        url: "https://jazz.hostingradio.ru:8010/jazz-256",
        genre: "Джаз"
    },
    {
        id: 8,
        name: "Rock Radio",
        frequency: "FM 107.4",
        url: "https://rock.hostingradio.ru:8035/rock256.mp3",
        genre: "Рок"
    }
];

// Текущее состояние
let currentStationIndex = 0;
let isPlaying = false;
let audioPlayer = document.getElementById('radio-player');

// Элементы DOM
const currentStationElement = document.getElementById('current-station');
const currentFrequencyElement = document.getElementById('current-frequency');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const playText = document.getElementById('play-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const volumeSlider = document.getElementById('volume-slider');
const stationsContainer = document.getElementById('stations-container');

// Инициализация
function initRadio() {
    // Загружаем список станций
    loadStationsList();
    
    // Устанавливаем первую станцию
    setStation(currentStationIndex);
    
    // Настройка громкости
    audioPlayer.volume = volumeSlider.value / 100;
    
    // Обработчики событий
    setupEventListeners();
}

// Загрузка списка станций
function loadStationsList() {
    stationsContainer.innerHTML = '';
    
    radioStations.forEach((station, index) => {
        const stationElement = document.createElement('div');
        stationElement.className = `station-item ${index === currentStationIndex ? 'active' : ''}`;
        stationElement.innerHTML = `
            <div class="station-item-name">${station.name}</div>
            <div class="station-item-frequency">${station.frequency}</div>
            <div class="station-item-genre">${station.genre}</div>
        `;
        
        stationElement.addEventListener('click', () => {
            setStation(index);
            playRadio();
        });
        
        stationsContainer.appendChild(stationElement);
    });
}

// Установка текущей станции
function setStation(index) {
    // Обновляем индекс
    currentStationIndex = index;
    
    // Получаем данные станции
    const station = radioStations[currentStationIndex];
    
    // Обновляем отображение
    currentStationElement.textContent = station.name;
    currentFrequencyElement.textContent = station.frequency;
    
    // Устанавливаем источник аудио
    audioPlayer.src = station.url;
    
    // Обновляем активную станцию в списке
    updateActiveStation();
}

// Обновление активной станции в списке
function updateActiveStation() {
    const stationItems = document.querySelectorAll('.station-item');
    stationItems.forEach((item, index) => {
        if (index === currentStationIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Воспроизведение/пауза
function togglePlay() {
    if (isPlaying) {
        pauseRadio();
    } else {
        playRadio();
    }
}

// Воспроизведение радио
function playRadio() {
    audioPlayer.play()
        .then(() => {
            isPlaying = true;
            playIcon.className = 'fas fa-pause';
            playText.textContent = 'Пауза';
            playBtn.classList.add('playing');
        })
        .catch(error => {
            console.error('Ошибка воспроизведения:', error);
            alert('Не удалось воспроизвести радиостанцию. Проверьте подключение к интернету.');
        });
}

// Пауза радио
function pauseRadio() {
    audioPlayer.pause();
    isPlaying = false;
    playIcon.className = 'fas fa-play';
    playText.textContent = 'Воспроизвести';
    playBtn.classList.remove('playing');
}

// Следующая станция
function nextStation() {
    currentStationIndex = (currentStationIndex + 1) % radioStations.length;
    setStation(currentStationIndex);
    
    if (isPlaying) {
        playRadio();
    }
}

// Предыдущая станция
function prevStation() {
    currentStationIndex = (currentStationIndex - 1 + radioStations.length) % radioStations.length;
    setStation(currentStationIndex);
    
    if (isPlaying) {
        playRadio();
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Кнопка воспроизведения/паузы
    playBtn.addEventListener('click', togglePlay);
    
    // Кнопки переключения станций
    prevBtn.addEventListener('click', prevStation);
    nextBtn.addEventListener('click', nextStation);
    
    // Регулятор громкости
    volumeSlider.addEventListener('input', () => {
        audioPlayer.volume = volumeSlider.value / 100;
    });
    
    // Управление с клавиатуры
    document.addEventListener('keydown', (event) => {
        switch(event.key) {
            case ' ':
            case 'Spacebar':
                event.preventDefault();
                togglePlay();
                break;
            case 'ArrowLeft':
                prevStation();
                break;
            case 'ArrowRight':
                nextStation();
                break;
            case 'ArrowUp':
                volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
                audioPlayer.volume = volumeSlider.value / 100;
                break;
            case 'ArrowDown':
                volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
                audioPlayer.volume = volumeSlider.value / 100;
                break;
        }
    });
    
    // Обработка ошибок аудио
    audioPlayer.addEventListener('error', () => {
        console.error('Ошибка загрузки аудио');
        alert('Не удалось загрузить радиостанцию. Попробуйте другую станцию.');
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initRadio);
