// Pexels API Configuration
const CONFIG = {
    PEXELS_API_KEY: 'ifCluXkooHbyMeTn0XHjhTf8JWslUk4KnY2GlgqAumaTqd3ZSzFej8Aa'
};

// Vocabulary database with English-Thai translations
const vocabulary = {
    greetings: [
        { english: "Hello", thai: "สวัสดี", pronunciation: "sà-wàt-dee" },
        { english: "Good morning", thai: "อรุณสวัสดิ์", pronunciation: "à-run sà-wàt" },
        { english: "Good night", thai: "ราตรีสวัสดิ์", pronunciation: "raa-dtree sà-wàt" },
        { english: "Goodbye", thai: "ลาก่อน", pronunciation: "laa gòn" },
        { english: "Thank you", thai: "ขอบคุณ", pronunciation: "kòp kun" },
        { english: "You're welcome", thai: "ยินดี", pronunciation: "yin dee" },
        { english: "Sorry", thai: "ขอโทษ", pronunciation: "kŏr tôht" },
        { english: "Excuse me", thai: "ขอโทษ", pronunciation: "kŏr tôht" },
        { english: "Please", thai: "กรุณา", pronunciation: "gà-ru-naa" },
        { english: "How are you?", thai: "สบายดีไหม", pronunciation: "sà-baai dee măi" }
    ],
    daily: [
        { english: "Yes", thai: "ใช่", pronunciation: "châi" },
        { english: "No", thai: "ไม่ใช่", pronunciation: "mâi châi" },
        { english: "I don't understand", thai: "ฉันไม่เข้าใจ", pronunciation: "chăn mâi kâo jai" },
        { english: "Help", thai: "ช่วยด้วย", pronunciation: "chûay dûay" },
        { english: "Water", thai: "น้ำ", pronunciation: "náam" },
        { english: "Eat", thai: "กิน", pronunciation: "gin" },
        { english: "Sleep", thai: "นอน", pronunciation: "non" },
        { english: "Go", thai: "ไป", pronunciation: "bpai" },
        { english: "Come", thai: "มา", pronunciation: "maa" },
        { english: "Buy", thai: "ซื้อ", pronunciation: "séu" }
    ],
    food: [
        { english: "Rice", thai: "ข้าว", pronunciation: "kâao" },
        { english: "Chicken", thai: "ไก่", pronunciation: "gài" },
        { english: "Pork", thai: "หมู", pronunciation: "mŏo" },
        { english: "Fish", thai: "ปลา", pronunciation: "bplaa" },
        { english: "Vegetables", thai: "ผัก", pronunciation: "pàk" },
        { english: "Fruit", thai: "ผลไม้", pronunciation: "pŏn-lá-máai" },
        { english: "Egg", thai: "ไข่", pronunciation: "kài" },
        { english: "Noodles", thai: "ก๋วยเตี๋ยว", pronunciation: "gŭay-dtĭeow" },
        { english: "Coffee", thai: "กาแฟ", pronunciation: "gaa-fae" },
        { english: "Tea", thai: "ชา", pronunciation: "chaa" }
    ],
    numbers: [
        { english: "Zero", thai: "ศูนย์", pronunciation: "sŏon" },
        { english: "One", thai: "หนึ่ง", pronunciation: "nèung" },
        { english: "Two", thai: "สอง", pronunciation: "sŏng" },
        { english: "Three", thai: "สาม", pronunciation: "săam" },
        { english: "Four", thai: "สี่", pronunciation: "sèe" },
        { english: "Five", thai: "ห้า", pronunciation: "hâa" },
        { english: "Six", thai: "หก", pronunciation: "hòk" },
        { english: "Seven", thai: "เจ็ด", pronunciation: "jèt" },
        { english: "Eight", thai: "แปด", pronunciation: "bpàet" },
        { english: "Nine", thai: "เก้า", pronunciation: "gâo" },
        { english: "Ten", thai: "สิบ", pronunciation: "sìp" }
    ],
    colors: [
        { english: "Red", thai: "สีแดง", pronunciation: "sĕe daeng" },
        { english: "Blue", thai: "สีน้ำเงิน", pronunciation: "sĕe nám ngern" },
        { english: "Green", thai: "สีเขียว", pronunciation: "sĕe kĭeow" },
        { english: "Yellow", thai: "สีเหลือง", pronunciation: "sĕe lĕuang" },
        { english: "White", thai: "สีขาว", pronunciation: "sĕe kăao" },
        { english: "Black", thai: "สีดำ", pronunciation: "sĕe dam" },
        { english: "Pink", thai: "สีชมพู", pronunciation: "sĕe chom-poo" },
        { english: "Orange", thai: "สีส้ม", pronunciation: "sĕe sôm" },
        { english: "Purple", thai: "สีม่วง", pronunciation: "sĕe mûang" },
        { english: "Brown", thai: "สีน้ำตาล", pronunciation: "sĕe nám dtaan" }
    ],
    family: [
        { english: "Mother", thai: "แม่", pronunciation: "mâe" },
        { english: "Father", thai: "พ่อ", pronunciation: "pôr" },
        { english: "Older sister", thai: "พี่สาว", pronunciation: "pêe săao" },
        { english: "Older brother", thai: "พี่ชาย", pronunciation: "pêe chaai" },
        { english: "Younger sister", thai: "น้องสาว", pronunciation: "nóng săao" },
        { english: "Younger brother", thai: "น้องชาย", pronunciation: "nóng chaai" },
        { english: "Grandmother", thai: "ยาย", pronunciation: "yaai" },
        { english: "Grandfather", thai: "ปู่", pronunciation: "bpùu" },
        { english: "Child", thai: "ลูก", pronunciation: "lôok" },
        { english: "Friend", thai: "เพื่อน", pronunciation: "pêuan" }
    ],
    travel: [
        { english: "Airport", thai: "สนามบิน", pronunciation: "sà-năam bin" },
        { english: "Hotel", thai: "โรงแรม", pronunciation: "rohng raem" },
        { english: "Restaurant", thai: "ร้านอาหาร", pronunciation: "ráan aa-hăan" },
        { english: "Taxi", thai: "แท็กซี่", pronunciation: "táek-sêe" },
        { english: "Bus", thai: "รถเมล์", pronunciation: "rót mae" },
        { english: "Train", thai: "รถไฟ", pronunciation: "rót fai" },
        { english: "Ticket", thai: "ตั๋ว", pronunciation: "dtŭa" },
        { english: "Map", thai: "แผนที่", pronunciation: "păen-têe" },
        { english: "Left", thai: "ซ้าย", pronunciation: "sáai" },
        { english: "Right", thai: "ขวา", pronunciation: "kwăa" }
    ]
};

// Game state
let gameState = {
    currentCard: null,
    currentCategory: 'all',
    score: 0,
    correct: 0,
    wrong: 0,
    isFlipped: false,
    gameStarted: false,
    usedCards: [],
    availableCards: [],
    hintUsed: false,
    flipCard: 0,
    streak: 0,
    bestStreak: 0
};

// DOM elements
const cardImage = document.getElementById('card-image');
const cardImageBack = document.getElementById('card-image-back');
const imageLoader = document.getElementById('image-loader');
const flashcard = document.getElementById('flashcard');
const englishWord = document.getElementById('english-word');
const thaiWord = document.getElementById('thai-word');
const pronunciation = document.getElementById('pronunciation');
const hint = document.getElementById('hint');

const flipBtn = document.getElementById('flip-btn');
const hintBtn = document.getElementById('hint-btn');
const correctBtn = document.getElementById('correct-btn');
const wrongBtn = document.getElementById('wrong-btn');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const categorySelect = document.getElementById('category');

const scoreDisplay = document.getElementById('score');
const correctDisplay = document.getElementById('correct');
const wrongDisplay = document.getElementById('wrong');
const progressDisplay = document.getElementById('progress');

// Utility: Shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Get cards for selected category
function getCardsForCategory(category) {
    if (category === 'all') {
        let allCards = [];
        for (let cat in vocabulary) {
            allCards = allCards.concat(vocabulary[cat]);
        }
        return allCards;
    }
    return vocabulary[category] || [];
}

// Fetch image from Pexels API via our server
async function fetchImageFromPexels(searchQuery) {
    try {
        const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(searchQuery)}&per_page=1&orientation=landscape`, {
            headers: {
                'Authorization': CONFIG.PEXELS_API_KEY
            }
        });

        if (!response.ok) {
            console.error('Pexels API error:', response.status);
            return null;
        }

        const data = await response.json();
        
        if (data.photos && data.photos.length > 0) {
            return data.photos[0].src.medium;
        }
        return null;
    } catch (error) {
        console.error('Error fetching image:', error);
        return null;
    }
}

// Update statistics display
function updateStats() {
    scoreDisplay.textContent = gameState.score;
    correctDisplay.textContent = gameState.correct;
        wrongDisplay.textContent = gameState.wrong;

        const total = getCardsForCategory(gameState.currentCategory).length;
        const current = gameState.usedCards.length;
        progressDisplay.textContent = `${current}/${total}`;
    }
    // Celebration effects
    function playSound(type) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'streak') {
            // Ascending notes for streak
            const notes = [523.25, 659.25, 783.99, 1046.50];
            let time = audioContext.currentTime;
            notes.forEach((freq, i) => {
                oscillator.frequency.setValueAtTime(freq, time + i * 0.1);
            });
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } else if (type === 'complete') {
            // Victory fanfare
            const melody = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
            let time = audioContext.currentTime;
            melody.forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.2, time + i * 0.15);
                gain.gain.exponentialRampToValueAtTime(0.01, time + i * 0.15 + 0.3);
                osc.start(time + i * 0.15);
                osc.stop(time + i * 0.15 + 0.3);
            });
        }
    }

    function createFireworks() {
        const container = document.createElement('div');
        container.className = 'fireworks';
        document.body.appendChild(container);

        const colors = ['#f093fb', '#f5576c', '#667eea', '#764ba2', '#ffd700', '#00ff00'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.5;
                
                for (let j = 0; j < 12; j++) {
                    const firework = document.createElement('div');
                    firework.className = 'firework';
                    firework.style.left = x + 'px';
                    firework.style.top = y + 'px';
                    firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    
                    const angle = (j / 12) * Math.PI * 2;
                    const distance = 100 + Math.random() * 100;
                    firework.style.setProperty('--x', Math.cos(angle) * distance + 'px');
                    firework.style.setProperty('--y', Math.sin(angle) * distance + 'px');
                    
                    container.appendChild(firework);
                    
                    setTimeout(() => firework.remove(), 1000);
                }
            }, i * 100);
        }

        setTimeout(() => container.remove(), 4000);
    }

    function celebrateStreak(streak) {
        playSound('streak');
        
        const badge = document.createElement('div');
        badge.className = 'streak-badge';
        badge.innerHTML = `🔥 ${streak} แถว!<br>${streak} in a row!`;
        document.body.appendChild(badge);
        
        const gameArea = document.querySelector('.game-area');
        gameArea.classList.add('celebrate');
        
        setTimeout(() => {
            badge.remove();
            gameArea.classList.remove('celebrate');
        }, 4000);
    }

    function celebrateCompletion() {
        playSound('complete');
        createFireworks();
        
        const badge = document.createElement('div');
        badge.className = 'streak-badge';
        badge.innerHTML = `🎉 เสร็จแล้ว!<br>All Complete!`;
        document.body.appendChild(badge);
        
        setTimeout(() => badge.remove(), 4000);
    }
    // Toggle button visibility
    function toggleButtons(gameActive) {
        if (gameActive) {
            flipBtn.style.display = 'inline-block';
            hintBtn.style.display = 'inline-block';
            correctBtn.parentElement.style.display = 'grid';
            startBtn.style.display = 'none';
        } else {
            flipBtn.style.display = 'none';
            hintBtn.style.display = 'none';
            correctBtn.parentElement.style.display = 'none';
            startBtn.style.display = 'block';
        }
    }

    // Load next card
    async function loadNextCard() {
        if (gameState.availableCards.length === 0) {
            // All cards used - celebrate completion!
            celebrateCompletion();
            
            // Reshuffle for next round
            gameState.availableCards = shuffleArray([...gameState.usedCards]);
            gameState.usedCards = [];

            if (gameState.availableCards.length === 0) {
                endGame();
                return;
            }
        }

        gameState.currentCard = gameState.availableCards.pop();
        gameState.usedCards.push(gameState.currentCard);
        gameState.isFlipped = false;
        gameState.hintUsed = false;

        // Remove flipped class
        flashcard.classList.remove('flipped');
        flashcard.classList.remove('correct');
        flashcard.classList.remove('wrong');

        // Update card content
        englishWord.textContent = gameState.currentCard.english;
        thaiWord.textContent = gameState.currentCard.thai;
        pronunciation.textContent = `(${gameState.currentCard.pronunciation})`;
        hint.textContent = '';

        // Reset hint button
        hintBtn.style.display = 'inline-block';
        hintBtn.textContent = '💡 ดูรูปภาพ (Show Image Hint)';
        hintBtn.disabled = false;
        hintBtn.style.opacity = '1';

        // Load image from Pexels but keep it hidden initially
        cardImage.style.display = 'none';
        cardImageBack.style.display = 'none';
        imageLoader.style.display = 'block';

        const imageUrl = await fetchImageFromPexels(gameState.currentCard.english);

        if (imageUrl) {
            cardImage.src = imageUrl;
            cardImageBack.src = imageUrl;
            cardImage.alt = gameState.currentCard.english;
            cardImageBack.alt = gameState.currentCard.english;
        }

        imageLoader.style.display = 'none';
    }

    // Flip card
    function flipCard() {
        if (!gameState.gameStarted || !gameState.currentCard) return;

        gameState.isFlipped = !gameState.isFlipped;
        flashcard.classList.toggle('flipped');

        // Show image on back side if hint wasn't used
        if (gameState.isFlipped && !gameState.hintUsed) {
            cardImageBack.style.display = 'block';
        }
    }

    // Show hint (image on front side)
    function showHint() {
        if (!gameState.gameStarted || !gameState.currentCard) return;

        if (!gameState.hintUsed) {
            gameState.hintUsed = true;
            cardImage.style.display = 'block';
            hintBtn.textContent = '✓ คำใบ้แสดงแล้ว (Hint Shown)';
            hintBtn.disabled = true;
            hintBtn.style.opacity = '0.6';
        }
    }

    // Handle answer
    function handleAnswer(isCorrect) {
        if (!gameState.gameStarted || !gameState.currentCard) return;

        if (isCorrect) {
            gameState.correct++;
            gameState.score += 10;
            gameState.streak++;
            
            // Check for streak achievement
            if (gameState.streak >= 5 && gameState.streak % 5 === 0) {
                celebrateStreak(gameState.streak);
            }
            
            if (gameState.streak > gameState.bestStreak) {
                gameState.bestStreak = gameState.streak;
            }
            
            flashcard.classList.add('correct');
        } else {
            gameState.wrong++;
            gameState.score = Math.max(0, gameState.score - 5);
            gameState.streak = 0; // Reset streak
            flashcard.classList.add('wrong');
        }

        updateStats();

        // Load next card after a short delay
        setTimeout(() => {
            loadNextCard();
        }, 500);
    }

    // Start game
    function startGame() {
        gameState.currentCategory = categorySelect.value;
        gameState.availableCards = shuffleArray(getCardsForCategory(gameState.currentCategory));
        gameState.usedCards = [];
        gameState.score = 0;
        gameState.correct = 0;
        gameState.wrong = 0;
        gameState.streak = 0;
        gameState.gameStarted = true;

        updateStats();
        toggleButtons(true);
        loadNextCard();
    }

    // Reset game
    function resetGame() {
        gameState = {
            currentCard: null,
            currentCategory: 'all',
            score: 0,
            correct: 0,
            wrong: 0,
            isFlipped: false,
            gameStarted: false,
            usedCards: [],
            availableCards: [],
            hintUsed: false
        };

        flashcard.classList.remove('flipped');
        flashcard.classList.remove('correct');
        flashcard.classList.remove('wrong');

        englishWord.textContent = 'Click Start to Begin';
        thaiWord.textContent = 'คลิกเริ่มเกม';
        pronunciation.textContent = '';
        hint.textContent = '';

        // Hide images
        cardImage.style.display = 'none';
        cardImageBack.style.display = 'none';
        imageLoader.style.display = 'none';

        // Reset hint button
        hintBtn.style.display = 'none';
        hintBtn.disabled = false;
        hintBtn.style.opacity = '1';

        updateStats();
        toggleButtons(false);
    }

    // Change category
    function changeCategory() {
        if (gameState.gameStarted) {
            const confirmChange = confirm('คุณต้องการเปลี่ยนหมวดหมู่ใช่หรือไม่? เกมจะเริ่มใหม่ (Change category? Game will restart)');
            if (confirmChange) {
                resetGame();
            } else {
                categorySelect.value = gameState.currentCategory;
            }
        }
    }

    // End game
    function endGame() {
        gameState.gameStarted = false;
        toggleButtons(false);
        alert(`จบเกม! (Game Over!)\nคะแนนรวม (Total Score): ${gameState.score}\nถูก (Correct): ${gameState.correct}\nผิด (Wrong): ${gameState.wrong}`);
    }

    // Initialize the game
    function initializeGame() {
        updateStats();
        toggleButtons(false);
    }

    // Event listeners
    flipBtn.addEventListener('click', flipCard);
    hintBtn.addEventListener('click', showHint);
    correctBtn.addEventListener('click', () => handleAnswer(true));
    wrongBtn.addEventListener('click', () => handleAnswer(false));
    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);
    categorySelect.addEventListener('change', changeCategory);

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', initializeGame);

// ==================== CANADA TRIVIA & SLIDESHOW ====================

// Canada trivia questions
const canadaTrivia = [
    {
        question: "What is the capital city of Canada?",
        options: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
        correct: 1,
        explanation: "Ottawa is the capital of Canada, located in Ontario."
    },
    {
        question: "Which animal is a national symbol of Canada?",
        options: ["Eagle", "Beaver", "Moose", "Bear"],
        correct: 1,
        explanation: "The beaver is one of Canada's national symbols and appears on the nickel coin."
    },
    {
        question: "How many provinces does Canada have?",
        options: ["8", "10", "12", "13"],
        correct: 1,
        explanation: "Canada has 10 provinces and 3 territories."
    },
    {
        question: "What are Canada's official languages?",
        options: ["English only", "French only", "English and French", "English, French, and Spanish"],
        correct: 2,
        explanation: "Canada is officially bilingual with English and French."
    },
    {
        question: "What is Canada's national sport?",
        options: ["Hockey", "Lacrosse", "Both Hockey and Lacrosse", "Baseball"],
        correct: 2,
        explanation: "Canada has two national sports: ice hockey (winter) and lacrosse (summer)."
    },
    {
        question: "Which is the largest city in Canada by population?",
        options: ["Montreal", "Vancouver", "Toronto", "Calgary"],
        correct: 2,
        explanation: "Toronto is Canada's largest city with over 2.9 million people."
    },
    {
        question: "What famous waterfall is located on the Canada-US border?",
        options: ["Victoria Falls", "Niagara Falls", "Angel Falls", "Iguazu Falls"],
        correct: 1,
        explanation: "Niagara Falls is a famous waterfall on the border between Ontario and New York."
    },
    {
        question: "What is the name of Canada's national police force?",
        options: ["FBI", "RCMP", "Scotland Yard", "Interpol"],
        correct: 1,
        explanation: "The Royal Canadian Mounted Police (RCMP) is Canada's national police service."
    },
    {
        question: "Which ocean is NOT touching Canada?",
        options: ["Pacific Ocean", "Atlantic Ocean", "Arctic Ocean", "Indian Ocean"],
        correct: 3,
        explanation: "Canada borders three oceans: Pacific, Atlantic, and Arctic, but not the Indian Ocean."
    },
    {
        question: "What leaf appears on the Canadian flag?",
        options: ["Oak Leaf", "Maple Leaf", "Palm Leaf", "Pine Leaf"],
        correct: 1,
        explanation: "The red maple leaf is the central symbol on Canada's flag."
    }
];

// Canada slideshow topics
const canadaSlideTopics = [
    { query: "Canadian Rockies mountains", caption: "The Majestic Canadian Rockies" },
    { query: "Niagara Falls Canada", caption: "Beautiful Niagara Falls" },
    { query: "Toronto CN Tower", caption: "Toronto's Iconic CN Tower" },
    { query: "Vancouver city skyline", caption: "Vancouver Skyline" },
    { query: "Quebec City old town", caption: "Historic Quebec City" },
    { query: "Banff National Park", caption: "Stunning Banff National Park" },
    { query: "Ottawa Parliament", caption: "Parliament Hill, Ottawa" },
    { query: "Montreal cityscape", caption: "Vibrant Montreal" },
    { query: "Northern lights Canada", caption: "Aurora Borealis in Canada" },
    { query: "Lake Louise Canada", caption: "Beautiful Lake Louise" }
];

// Trivia game state
const triviaState = {
    currentQuestion: 0,
    score: 0,
    questions: [],
    answered: false
};

// Slideshow state
const slideshowState = {
    currentSlide: 0,
    images: [],
    isPlaying: true,
    interval: null
};

// Mode switching
const flashcardModeBtn = document.getElementById('flashcard-mode-btn');
const canadaModeBtn = document.getElementById('canada-mode-btn');
const flashcardSection = document.getElementById('flashcard-section');
const canadaSection = document.getElementById('canada-section');

flashcardModeBtn.addEventListener('click', () => {
    flashcardModeBtn.classList.add('active');
    canadaModeBtn.classList.remove('active');
    flashcardSection.style.display = 'block';
    canadaSection.style.display = 'none';
    stopSlideshow();
});

canadaModeBtn.addEventListener('click', () => {
    canadaModeBtn.classList.add('active');
    flashcardModeBtn.classList.remove('active');
    canadaSection.style.display = 'block';
    flashcardSection.style.display = 'none';
    initializeSlideshow();
});

// Slideshow functions
async function fetchCanadaImage(topic) {
    try {
        const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(topic)}&per_page=1&orientation=landscape`, {
            headers: {
                'Authorization': CONFIG.PEXELS_API_KEY
            }
        });

        if (!response.ok) return null;

        const data = await response.json();
        return data.photos && data.photos.length > 0 ? data.photos[0].src.large : null;
    } catch (error) {
        console.error('Error fetching Canada image:', error);
        return null;
    }
}

async function initializeSlideshow() {
    if (slideshowState.images.length > 0) {
        startSlideshow();
        return;
    }

    const loader = document.getElementById('slide-loader');
    loader.style.display = 'block';

    // Load all images
    for (const topic of canadaSlideTopics) {
        const imageUrl = await fetchCanadaImage(topic.query);
        if (imageUrl) {
            slideshowState.images.push({
                url: imageUrl,
                caption: topic.caption
            });
        }
    }

    loader.style.display = 'none';
    
    if (slideshowState.images.length > 0) {
        showSlide(0);
        startSlideshow();
    }
}

function showSlide(index) {
    const image = document.getElementById('slideshow-image');
    const caption = document.getElementById('slide-caption');
    
    if (slideshowState.images.length === 0) return;
    
    slideshowState.currentSlide = (index + slideshowState.images.length) % slideshowState.images.length;
    const slide = slideshowState.images[slideshowState.currentSlide];
    
    image.src = slide.url;
    image.style.display = 'block';
    caption.textContent = slide.caption;
}

function startSlideshow() {
    stopSlideshow();
    slideshowState.isPlaying = true;
    document.getElementById('pause-slide').textContent = '⏸ Pause';
    
    slideshowState.interval = setInterval(() => {
        showSlide(slideshowState.currentSlide + 1);
    }, 4000);
}

function stopSlideshow() {
    if (slideshowState.interval) {
        clearInterval(slideshowState.interval);
        slideshowState.interval = null;
    }
    slideshowState.isPlaying = false;
}

// Slideshow controls
document.getElementById('prev-slide').addEventListener('click', () => {
    showSlide(slideshowState.currentSlide - 1);
});

document.getElementById('next-slide').addEventListener('click', () => {
    showSlide(slideshowState.currentSlide + 1);
});

document.getElementById('pause-slide').addEventListener('click', () => {
    if (slideshowState.isPlaying) {
        stopSlideshow();
        document.getElementById('pause-slide').textContent = '▶ Play';
    } else {
        startSlideshow();
    }
});

// Trivia functions
function startTrivia() {
    triviaState.questions = shuffleArray([...canadaTrivia]);
    triviaState.currentQuestion = 0;
    triviaState.score = 0;
    triviaState.answered = false;
    
    updateTriviaStats();
    loadTriviaQuestion();
}

function loadTriviaQuestion() {
    if (triviaState.currentQuestion >= triviaState.questions.length) {
        showTriviaComplete();
        return;
    }
    
    const question = triviaState.questions[triviaState.currentQuestion];
    const questionEl = document.getElementById('trivia-question');
    const optionsEl = document.getElementById('trivia-options');
    const feedbackEl = document.getElementById('trivia-feedback');
    
    questionEl.textContent = question.question;
    feedbackEl.textContent = '';
    feedbackEl.className = 'trivia-feedback';
    optionsEl.style.display = 'grid';
    optionsEl.innerHTML = '';
    
    triviaState.answered = false;
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'trivia-option';
        btn.textContent = option;
        btn.addEventListener('click', () => checkTriviaAnswer(index));
        optionsEl.appendChild(btn);
    });
}

function checkTriviaAnswer(selected) {
    if (triviaState.answered) return;
    
    triviaState.answered = true;
    const question = triviaState.questions[triviaState.currentQuestion];
    const options = document.querySelectorAll('.trivia-option');
    const feedbackEl = document.getElementById('trivia-feedback');
    
    options.forEach((opt, idx) => {
        opt.classList.add('disabled');
        if (idx === question.correct) {
            opt.classList.add('correct');
        } else if (idx === selected && selected !== question.correct) {
            opt.classList.add('wrong');
        }
    });
    
    if (selected === question.correct) {
        triviaState.score += 10;
        feedbackEl.textContent = `✅ Correct! ${question.explanation}`;
        feedbackEl.className = 'trivia-feedback correct';
        playSound('streak');
    } else {
        feedbackEl.textContent = `❌ Wrong. ${question.explanation}`;
        feedbackEl.className = 'trivia-feedback wrong';
    }
    
    updateTriviaStats();
    
    setTimeout(() => {
        triviaState.currentQuestion++;
        loadTriviaQuestion();
    }, 3500);
}

function updateTriviaStats() {
    document.getElementById('trivia-score').textContent = triviaState.score;
    document.getElementById('trivia-progress').textContent = 
        `${triviaState.currentQuestion}/${triviaState.questions.length}`;
}

function showTriviaComplete() {
    const questionEl = document.getElementById('trivia-question');
    const optionsEl = document.getElementById('trivia-options');
    const feedbackEl = document.getElementById('trivia-feedback');
    
    questionEl.textContent = `🎉 Quiz Complete! Your score: ${triviaState.score}/${triviaState.questions.length * 10}`;
    optionsEl.style.display = 'none';
    feedbackEl.textContent = triviaState.score >= 70 ? 
        "🌟 Excellent! You know a lot about Canada!" : 
        "Keep learning! Try again to improve your score!";
    feedbackEl.className = 'trivia-feedback correct';
    
    celebrateCompletion();
}

function resetTrivia() {
    triviaState.currentQuestion = 0;
    triviaState.score = 0;
    triviaState.answered = false;
    
    document.getElementById('trivia-question').textContent = 
        'Click "Start Trivia" to begin learning about Canada!';
    document.getElementById('trivia-options').style.display = 'none';
    document.getElementById('trivia-feedback').textContent = '';
    updateTriviaStats();
}

// Trivia controls
document.getElementById('start-trivia-btn').addEventListener('click', startTrivia);
document.getElementById('reset-trivia-btn').addEventListener('click', resetTrivia);