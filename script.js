/* ============================================================
   WORD LINKS – The Word Connection Game
   ============================================================ */

// ==================== PUZZLE DATABASE ====================
const PUZZLES = {
    easy: [
        {
            word: "BRIGHT",
            wordDef: "Full of light; shining strongly",
            targetWord: "NIGHT",
            targetDef: "The dark time between sunset and sunrise",
            connection: "rhyme",
            connectionHint: "These words rhyme!",
            extraHint: "Both end with -IGHT",
            distractors: [
                "A large bird that hunts at dusk",
                "Something knights wear on their heads",
                "A very small biting insect"
            ]
        },
        {
            word: "BRIDGE",
            wordDef: "A structure built over a river for crossing",
            targetWord: "RIDGE",
            targetDef: "A long narrow hilltop or mountain edge",
            connection: "contains",
            connectionHint: "One word hides inside the other!",
            extraHint: "Remove the first letter of the longer word",
            distractors: [
                "The edge of a cliff where the land drops away",
                "A type of large bird with a long neck",
                "The flat part of a ship's deck"
            ]
        },
        {
            word: "SING",
            wordDef: "To make musical sounds with your voice",
            targetWord: "RING",
            targetDef: "A small circular band worn on your finger",
            connection: "rhyme",
            connectionHint: "These words rhyme!",
            extraHint: "They both end with -ING",
            distractors: [
                "To hit something making a loud bell sound",
                "A string pulled to fire an arrow",
                "The king of the jungle"
            ]
        },
        {
            word: "HEART",
            wordDef: "The organ in your chest that pumps blood",
            targetWord: "EARTH",
            targetDef: "The planet we live on",
            connection: "anagram",
            connectionHint: "These words are anagrams — same letters, different order!",
            extraHint: "Just move the H from the start to the end",
            distractors: [
                "The red center of a watermelon",
                "A measurement of how warm something is",
                "A shape with five equal sides"
            ]
        },
        {
            word: "COLD",
            wordDef: "Having a low temperature; not warm",
            targetWord: "HOT",
            targetDef: "Having a high temperature; very warm",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "Think about temperature — one end to the other",
            distractors: [
                "A cooking pot used on a stove",
                "A small rounded mark on your skin",
                "The past tense of 'hit'"
            ]
        },
        {
            word: "LIGHT",
            wordDef: "The brightness that lets you see things",
            targetWord: "DARK",
            targetDef: "With little or no light; the opposite of bright",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "Think about day and night",
            distractors: [
                "A type of small shark",
                "A piece of bark from a tree",
                "A musical note lower than 're'"
            ]
        },
        {
            word: "HEAR",
            wordDef: "To perceive sound with your ears",
            targetWord: "HERE",
            targetDef: "In this place; at this location",
            connection: "homophone",
            connectionHint: "These words sound exactly the same!",
            extraHint: "One is about ears, the other is about a place",
            distractors: [
                "The hair on a rabbit",
                "To make something clean with water",
                "A large deer with antlers"
            ]
        },
        {
            word: "FLOUR",
            wordDef: "A fine powder made from grinding grains, used in baking",
            targetWord: "FLOWER",
            targetDef: "The colorful, blooming part of a plant",
            connection: "homophone",
            connectionHint: "These words sound exactly the same!",
            extraHint: "One is for baking, the other grows in gardens",
            distractors: [
                "A tower that grinds grain into powder",
                "A liquid that flows out of a faucet",
                "A person who makes bread for a living"
            ]
        },
        {
            word: "BARK",
            wordDef: "The rough outer covering of a tree trunk",
            targetWord: "DOG",
            targetDef: "A domesticated animal that barks and wags its tail",
            connection: "double-meaning",
            connectionHint: "The given word has a double meaning — and one meaning connects to the answer!",
            extraHint: "The given word is also a sound this animal makes!",
            distractors: [
                "A floating platform made of wooden logs",
                "A dark shade of brownish-red color",
                "A small bird that sings at dawn"
            ]
        },
        {
            word: "FAIR",
            wordDef: "A traveling show with rides and games",
            targetWord: "JUST",
            targetDef: "Fair and equal; treating everyone the same",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both can mean 'treating people equally'",
            distractors: [
                "Only a moment ago",
                "A legal ruling by a judge",
                "A strong burst of wind"
            ]
        },
        {
            word: "GOLD",
            wordDef: "A valuable yellow metal used in jewelry",
            targetWord: "SILVER",
            targetDef: "A shiny grayish-white precious metal",
            connection: "category",
            connectionHint: "These words belong to the same category!",
            extraHint: "Both are precious metals",
            distractors: [
                "A type of precious green gemstone",
                "The metal used to make soda cans",
                "A soft metal used in batteries"
            ]
        },
        {
            word: "MOON",
            wordDef: "The natural satellite that orbits the Earth",
            targetWord: "SUN",
            targetDef: "The star at the center of our solar system",
            connection: "category",
            connectionHint: "These words belong to the same category!",
            extraHint: "Both are objects you see in the sky",
            distractors: [
                "A fluffy white mass of water vapor in the sky",
                "A streak of light that flashes during a storm",
                "A colored arc that appears after rain"
            ]
        },
        {
            word: "CHESS",
            wordDef: "A board game of strategy between two players",
            targetWord: "CHECKERS",
            targetDef: "A board game where you jump over opponent's pieces",
            connection: "category",
            connectionHint: "These words belong to the same category!",
            extraHint: "Both are classic board games",
            distractors: [
                "The pattern on a tablecloth with alternating squares",
                "A person who verifies tickets at a theater",
                "A game played with a ball and racket on a court"
            ]
        },
        {
            word: "TROPICAL",
            wordDef: "Relating to the hot and humid regions near the equator",
            targetWord: "ARCTIC",
            targetDef: "The extremely cold region around the North Pole",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "One is the hottest zone, the other is the coldest",
            distractors: [
                "A game played on ice with a puck and sticks",
                "A type of white bird that lives near the ocean",
                "A word meaning ancient or very old"
            ]
        },
        {
            word: "PEACE",
            wordDef: "A state of calm and freedom from conflict",
            targetWord: "PIECE",
            targetDef: "A part or portion of something larger",
            connection: "homophone",
            connectionHint: "These words sound exactly the same!",
            extraHint: "One means calm, the other means a part of something",
            distractors: [
                "The staff carried by a bishop",
                "A type of bird related to pigeons",
                "A sweet dessert with a crust and filling"
            ]
        }
    ],

    medium: [
        {
            word: "GAZE",
            wordDef: "To look steadily and intently at something",
            targetWord: "MAZE",
            targetDef: "A complex network of paths designed as a puzzle to get lost in",
            connection: "rhyme",
            connectionHint: "These words rhyme!",
            extraHint: "Both end with -AZE",
            distractors: [
                "A feeling of puzzlement or bewilderment",
                "A light mist that reduces visibility",
                "A sharp turn or change in direction"
            ]
        },
        {
            word: "SLIME",
            wordDef: "A thick, slippery, gooey substance",
            targetWord: "SMILE",
            targetDef: "A happy expression formed by turning up the corners of your mouth",
            connection: "anagram",
            connectionHint: "These words are anagrams — same letters, different order!",
            extraHint: "Move the L from the middle to near the end",
            distractors: [
                "A narrow opening in a wall or fence",
                "The time when an event is planned to happen",
                "A cooking method using high heat and little fat"
            ]
        },
        {
            word: "FABLE",
            wordDef: "A short story with animal characters that teaches a moral lesson",
            targetWord: "TALE",
            targetDef: "A story or narrative about events",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both are types of stories",
            distractors: [
                "The flat appendage on the back of a fish",
                "A long narrow piece of land jutting into water",
                "The number after ninety-nine"
            ]
        },
        {
            word: "SHRINK",
            wordDef: "To become smaller in size or amount",
            targetWord: "GROW",
            targetDef: "To increase in size or develop over time",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "One means getting smaller, the other means getting bigger",
            distractors: [
                "A loud cry of pain or fear",
                "A row of objects placed in a line",
                "The gray residue left after something burns"
            ]
        },
        {
            word: "LUMBER",
            wordDef: "Wood that has been cut into boards for building",
            targetWord: "TIMBER",
            targetDef: "Wood used for building; also a warning cry when a tree falls",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both are words for wood used in construction",
            distractors: [
                "A large stone used in building walls",
                "The metal frame of a building under construction",
                "A tool used for smoothing rough surfaces"
            ]
        },
        {
            word: "PAIR",
            wordDef: "A set of two things that go together",
            targetWord: "PEAR",
            targetDef: "A sweet fruit that is narrow at the top and wide at the bottom",
            connection: "homophone",
            connectionHint: "These words sound exactly the same!",
            extraHint: "One means two of something, the other is a fruit",
            distractors: [
                "A large body of saltwater",
                "A small cave or opening in a cliff",
                "To cut something with scissors"
            ]
        },
        {
            word: "GRAVE",
            wordDef: "A hole in the ground where a deceased person is buried",
            targetWord: "SERIOUS",
            targetDef: "Not joking; solemn and thoughtful in manner",
            connection: "synonym",
            connectionHint: "These words share a meaning connection!",
            extraHint: "The given word also means the same as the answer",
            distractors: [
                "A long narrow channel dug in the ground",
                "A solemn promise or commitment",
                "The act of carving an image into stone"
            ]
        },
        {
            word: "PORT",
            wordDef: "A place where ships dock to load and unload cargo",
            targetWord: "IMPORT",
            targetDef: "To bring goods into a country from abroad for sale",
            connection: "contains",
            connectionHint: "One word hides inside the other!",
            extraHint: "The answer word starts with IM- and contains the given word",
            distractors: [
                "To be of great significance or value",
                "A detailed plan or strategy for achieving something",
                "To make a strong effort to accomplish something"
            ]
        },
        {
            word: "DRAFT",
            wordDef: "A current of air flowing through a room; also a preliminary version",
            targetWord: "DAFT",
            targetDef: "Silly, foolish, or slightly crazy in a fun way",
            connection: "contains",
            connectionHint: "One word almost hides inside the other — off by one letter!",
            extraHint: "Remove one letter from the given word to get the answer",
            distractors: [
                "The leftover part after something is used up",
                "A person who creates drawings and sketches",
                "The number equivalent to three plus one"
            ]
        },
        {
            word: "BEAM",
            wordDef: "A long thick piece of wood or metal used in building; also a ray of light",
            targetWord: "SMILE",
            targetDef: "A happy expression formed by turning up the corners of your mouth",
            connection: "synonym",
            connectionHint: "These words share a meaning connection!",
            extraHint: "The given word can also mean 'to smile happily'",
            distractors: [
                "A building where lawyers argue cases",
                "A sweet baked treat made with flour and sugar",
                "The outer layer of an animal's body"
            ]
        },
        {
            word: "PALE",
            wordDef: "Light in color; having less color than usual",
            targetWord: "PAIL",
            targetDef: "A bucket or container with a handle, used for carrying liquids",
            connection: "homophone",
            connectionHint: "These words sound exactly the same!",
            extraHint: "One is about color, the other is a container",
            distractors: [
                "To send out a circular piece of wood into water",
                "A narrow strip of land connecting two larger areas",
                "The pointed end of a spear or arrow"
            ]
        },
        {
            word: "STALK",
            wordDef: "The main stem of a plant",
            targetWord: "FOLLOW",
            targetDef: "To move behind someone or something going in the same direction",
            connection: "double-meaning",
            connectionHint: "The given word has a double meaning — one meaning connects to the answer!",
            extraHint: "The given word also means to secretly track someone's movements",
            distractors: [
                "A deep hole in the ground where plants grow",
                "To move in a twisting or turning pattern",
                "A protective covering worn on the head"
            ]
        }
    ],

    hard: [
        {
            word: "LIMPID",
            wordDef: "Perfectly clear and transparent, like pure water",
            targetWord: "VIVID",
            targetDef: "Producing very strong, clear images in the mind; intensely bright",
            connection: "rhyme",
            connectionHint: "The words rhyme — almost! They share a similar sound pattern!",
            extraHint: "Both end with -ID and have two syllables with stress on the first",
            distractors: [
                "An old English word for a type of willow tree",
                "The quality of being timid or easily frightened",
                "A rare gemstone found in volcanic rock"
            ]
        },
        {
            word: "LUGUBRIOUS",
            wordDef: "Looking or sounding sad, gloomy, and mournful",
            targetWord: "CHEERFUL",
            targetDef: "Noticeably happy, optimistic, and full of good spirits",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "One means deeply sad, the other means happily bright",
            distractors: [
                "A type of traditional folk dance from Eastern Europe",
                "The property of being easily bent without breaking",
                "A chemical process that removes impurities from metal"
            ]
        },
        {
            word: "LACONIC",
            wordDef: "Using very few words; brief and concise in speech",
            targetWord: "BRIEF",
            targetDef: "Lasting only a short time; concise and to the point",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both describe being short — one in speech, the other in time or length",
            distractors: [
                "A medieval weapon with a spiked ball on a chain",
                "A type of aromatic leaf used in Mediterranean cooking",
                "The scientific study of ancient writing systems"
            ]
        },
        {
            word: "DEFT",
            wordDef: "Neatly skillful and quick with one's hands",
            targetWord: "LEFT",
            targetDef: "The opposite direction of right; the side that's west when facing north",
            connection: "anagram",
            connectionHint: "These words are anagrams — same letters, different order!",
            extraHint: "Just swap two letters and you get the answer",
            distractors: [
                "A long narrow open container for holding water",
                "To divide or separate into smaller parts",
                "A small piece of paper torn from a larger sheet"
            ]
        },
        {
            word: "PLETHORA",
            wordDef: "A large or excessive amount of something",
            targetWord: "ABUNDANCE",
            targetDef: "A very large quantity of something; more than enough",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both mean having a LOT of something",
            distractors: [
                "The state of being unable to move or act",
                "A mathematical concept related to prime numbers",
                "The practice of collecting rare and valuable items"
            ]
        },
        {
            word: "UMBRA",
            wordDef: "The darkest part of a shadow, especially during an eclipse",
            targetWord: "SHADOW",
            targetDef: "A dark area produced by an object blocking the light",
            connection: "synonym",
            connectionHint: "These words share a meaning connection!",
            extraHint: "Both relate to darkness caused by blocking light",
            distractors: [
                "A device used to protect against rain",
                "A type of midnight blue pigment used by artists",
                "The scientific term for a raincloud formation"
            ]
        },
        {
            word: "FRUGAL",
            wordDef: "Sparing or economical with money; not wasteful",
            targetWord: "STINGY",
            targetDef: "Unwilling to give or spend; not generous",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both describe someone who doesn't like to spend money",
            distractors: [
                "A type of small stinging insect found in gardens",
                "The art of folding paper into decorative shapes",
                "A medieval cooking technique involving slow roasting"
            ]
        },
        {
            word: "SCRIBE",
            wordDef: "A person who copies out documents by hand, especially in ancient times",
            targetWord: "DESCRIBE",
            targetDef: "To give a detailed account of something in words",
            connection: "contains",
            connectionHint: "One word hides inside the other!",
            extraHint: "Add letters to the beginning of the given word",
            distractors: [
                "To write or carve words into a hard surface",
                "To subscribe to a magazine or service",
                "A formal inscription on a building or monument"
            ]
        },
        {
            word: "GAUDY",
            wordDef: "Extravagantly bright or showy in a tasteless way",
            targetWord: "TAWDRY",
            targetDef: "Showy but cheap and of poor quality",
            connection: "synonym",
            connectionHint: "These words have a similar meaning!",
            extraHint: "Both describe something that looks flashy but in a cheap, tacky way",
            distractors: [
                "A type of seagull found near coastlines",
                "The ceremonial walking pattern in a royal procession",
                "An old-fashioned word for a type of comedy show"
            ]
        },
        {
            word: "ARCHIVE",
            wordDef: "A collection of historical documents or records",
            targetWord: "ARCH",
            targetDef: "A curved symmetrical structure spanning an opening; also playfully teasing",
            connection: "contains",
            connectionHint: "One word hides inside the other!",
            extraHint: "The answer word is the first four letters of the given word",
            distractors: [
                "A large rectangular container for storage",
                "A sharp pointed weapon used in medieval combat",
                "The art of designing beautiful buildings"
            ]
        },
        {
            word: "VERBOSE",
            wordDef: "Using or expressed in more words than are needed",
            targetWord: "CONCISE",
            targetDef: "Giving a lot of information clearly and in few words",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "One uses too many words, the other uses just enough",
            distractors: [
                "A formal speech given at a graduation ceremony",
                "The ability to speak multiple languages fluently",
                "A special permit allowing entry to a restricted area"
            ]
        },
        {
            word: "FETTER",
            wordDef: "A chain or shackle used to restrain a prisoner",
            targetWord: "FREEDOM",
            targetDef: "The state of being able to act, speak, or think without restraint",
            connection: "antonym",
            connectionHint: "These words are opposites!",
            extraHint: "One means being held back, the other means being set free",
            distractors: [
                "A type of medieval festival with jousting",
                "The act of predicting future events",
                "A musical term meaning very fast and energetic"
            ]
        }
    ]
};

// ==================== GAME STATE ====================
const state = {
    screen: 'start',
    difficulty: 'medium',
    puzzles: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    hintsUsed: 0,
    wordGuessed: false,
    defGuessed: false,
    selectedDefIndex: -1,
    extraHintUsed: false,
    puzzlesPerRound: 5
};

// ==================== DOM ELEMENTS ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
    startScreen: $('#start-screen'),
    gameScreen: $('#game-screen'),
    resultsScreen: $('#results-screen'),
    playBtn: $('#play-btn'),
    backBtn: $('#back-btn'),
    streakCount: $('#streak-count'),
    streakBadge: $('#streak-badge'),
    scoreDisplay: $('#score-display'),
    progressFill: $('#progress-fill'),
    progressText: $('#progress-text'),
    hintText: $('#hint-text'),
    givenWord: $('#given-word'),
    givenDefinition: $('#given-definition'),
    wordInput: $('#word-input'),
    submitWordBtn: $('#submit-word-btn'),
    letterHint: $('#letter-hint'),
    defChoices: $('#definition-choices'),
    extraHintBtn: $('#extra-hint-btn'),
    skipBtn: $('#skip-btn'),
    resultOverlay: $('#result-overlay'),
    resultContent: $('#result-content'),
    givenWordCard: $('#given-word-card'),
    resultsEmoji: $('#results-emoji'),
    resultsTitle: $('#results-title'),
    finalScore: $('#final-score'),
    statCorrect: $('#stat-correct'),
    statStreak: $('#stat-streak'),
    statHints: $('#stat-hints'),
    playAgainBtn: $('#play-again-btn'),
    menuBtn: $('#menu-btn'),
    diffBtns: $$('.diff-btn')
};

// ==================== SCREEN MANAGEMENT ====================
function showScreen(screenId) {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const screen = $(`#${screenId}`);
    if (screen) {
        screen.classList.add('active');
        state.screen = screenId;
    }
}

// ==================== DIFFICULTY SELECTION ====================
dom.diffBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        dom.diffBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.difficulty = btn.dataset.difficulty;
    });
});

// Set default selection
document.querySelector('.diff-btn[data-difficulty="medium"]').classList.add('selected');

// ==================== GAME INITIALIZATION ====================
function startGame() {
    // Reset state
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.hintsUsed = 0;

    // Shuffle and pick puzzles
    const pool = [...PUZZLES[state.difficulty]];
    shuffleArray(pool);
    state.puzzles = pool.slice(0, state.puzzlesPerRound);

    // Update UI
    updateScoreDisplay();
    updateStreakDisplay();
    showScreen('game-screen');
    loadPuzzle();
}

function loadPuzzle() {
    const puzzle = state.puzzles[state.currentIndex];

    // Reset puzzle state
    state.wordGuessed = false;
    state.defGuessed = false;
    state.selectedDefIndex = -1;
    state.extraHintUsed = false;

    // Update progress
    const progress = ((state.currentIndex) / state.puzzles.length) * 100;
    dom.progressFill.style.width = progress + '%';
    dom.progressText.textContent = `${state.currentIndex + 1} / ${state.puzzles.length}`;

    // Update puzzle content
    dom.givenWord.textContent = puzzle.word;
    dom.givenDefinition.textContent = puzzle.targetDef;
    dom.hintText.textContent = puzzle.connectionHint;

    // Reset input
    dom.wordInput.value = '';
    dom.wordInput.disabled = false;
    dom.submitWordBtn.disabled = false;
    dom.letterHint.textContent = '';
    dom.letterHint.style.color = 'var(--purple)';
    dom.wordInput.placeholder = 'Type your answer...';
    dom.wordInput.classList.remove('bounce-in', 'shake');
    dom.wordInput.focus();

    // Build definition choices
    buildDefinitionChoices(puzzle);

    // Reset extra hint button
    dom.extraHintBtn.disabled = false;
    dom.extraHintBtn.style.display = '';
    dom.skipBtn.disabled = false;

    // Reset card animations
    dom.givenWordCard.classList.remove('glow-correct', 'glow-incorrect');
    dom.givenWordCard.style.animation = 'none';
    dom.givenWordCard.offsetHeight; // force reflow
    dom.givenWordCard.style.animation = '';
}

function buildDefinitionChoices(puzzle) {
    const choices = [...puzzle.distractors, puzzle.wordDef];
    shuffleArray(choices);

    dom.defChoices.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    choices.forEach((choice, i) => {
        const div = document.createElement('div');
        div.className = 'def-choice';
        div.dataset.index = i;
        div.dataset.isCorrect = choice === puzzle.wordDef ? 'true' : 'false';
        div.innerHTML = `
            <span class="def-choice-letter">${letters[i]}</span>
            <span class="def-choice-text">${choice}</span>
        `;
        div.addEventListener('click', () => selectDefinition(i));
        dom.defChoices.appendChild(div);
    });
}

function selectDefinition(index) {
    if (state.defGuessed) return;

    state.selectedDefIndex = index;
    const choices = dom.defChoices.querySelectorAll('.def-choice');

    // Remove previous selection
    choices.forEach(c => c.classList.remove('selected'));
    choices[index].classList.add('selected');

    // Auto-submit after a brief moment
    setTimeout(() => checkDefinitionAnswer(), 300);
}

// ==================== ANSWER CHECKING ====================
function checkWordAnswer() {
    if (state.wordGuessed) return;

    const puzzle = state.puzzles[state.currentIndex];
    const answer = dom.wordInput.value.trim().toUpperCase();
    const target = puzzle.targetWord.toUpperCase();

    if (!answer) {
        dom.wordInput.classList.add('shake');
        setTimeout(() => dom.wordInput.classList.remove('shake'), 500);
        return;
    }

    if (answer === target) {
        state.wordGuessed = true;
        dom.wordInput.disabled = true;
        dom.submitWordBtn.disabled = true;
        dom.wordInput.classList.add('bounce-in');
        dom.letterHint.textContent = 'Correct! 🎉';
        dom.letterHint.style.color = 'var(--teal)';
        dom.givenWordCard.classList.add('glow-correct');
        checkBothAnswered();
    } else {
        dom.wordInput.classList.add('shake');
        dom.letterHint.textContent = `Not quite — try again! The word has ${target.length} letters.`;
        dom.letterHint.style.color = 'var(--coral)';
        setTimeout(() => dom.wordInput.classList.remove('shake'), 500);
    }
}

function checkDefinitionAnswer() {
    if (state.defGuessed) return;

    const choices = dom.defChoices.querySelectorAll('.def-choice');
    const selected = choices[state.selectedDefIndex];

    if (!selected) return;

    const isCorrect = selected.dataset.isCorrect === 'true';

    if (isCorrect) {
        state.defGuessed = true;
        selected.classList.remove('selected');
        selected.classList.add('correct');
        checkBothAnswered();
    } else {
        selected.classList.remove('selected');
        selected.classList.add('incorrect');
        setTimeout(() => {
            selected.classList.remove('incorrect');
            state.selectedDefIndex = -1;
        }, 800);
    }
}

function checkBothAnswered() {
    if (state.wordGuessed && state.defGuessed) {
        // Both correct!
        const puzzle = state.puzzles[state.currentIndex];

        // Calculate points
        let points = 100;
        if (!state.extraHintUsed) points += 50;
        points += state.streak * 20; // Streak bonus

        state.score += points;
        state.correctCount++;
        state.streak++;
        if (state.streak > state.bestStreak) state.bestStreak = state.streak;

        updateScoreDisplay();
        updateStreakDisplay();

        // Show confetti!
        spawnConfetti();

        // Show result overlay
        setTimeout(() => {
            showPuzzleResult(true, points, puzzle);
        }, 600);
    }
}

function showPuzzleResult(correct, points, puzzle) {
    dom.resultOverlay.classList.add('active');

    if (correct) {
        dom.resultContent.innerHTML = `
            <div class="result-emoji">🎉</div>
            <h3 class="result-title correct">Correct!</h3>
            <div class="result-details">
                <strong>${puzzle.word}</strong> means: "${puzzle.wordDef}"<br>
                <strong>${puzzle.targetWord}</strong> means: "${puzzle.targetDef}"<br>
                <em>Connection: ${puzzle.connectionHint.replace('!', '')}</em>
            </div>
            <div class="result-points">+${points} points</div>
            <button class="result-next-btn" id="next-puzzle-btn">
                ${state.currentIndex < state.puzzles.length - 1 ? 'Next Puzzle →' : 'See Results →'}
            </button>
        `;
    } else {
        dom.resultContent.innerHTML = `
            <div class="result-emoji">😔</div>
            <h3 class="result-title incorrect">Not quite!</h3>
            <div class="result-details">
                <strong>${puzzle.word}</strong> means: "${puzzle.wordDef}"<br>
                <strong>${puzzle.targetWord}</strong> means: "${puzzle.targetDef}"<br>
                <em>Connection: ${puzzle.connectionHint.replace('!', '')}</em>
            </div>
            <button class="result-next-btn" id="next-puzzle-btn">
                ${state.currentIndex < state.puzzles.length - 1 ? 'Next Puzzle →' : 'See Results →'}
            </button>
        `;
    }

    // Button click handled via event delegation on resultOverlay (see listeners below)
}

function nextPuzzle() {
    state.currentIndex++;
    if (state.currentIndex >= state.puzzles.length) {
        showResults();
    } else {
        loadPuzzle();
    }
}

// ==================== SKIP / GIVE UP ====================
function skipPuzzle() {
    const puzzle = state.puzzles[state.currentIndex];

    // Reset streak
    state.streak = 0;
    updateStreakDisplay();

    // Mark both as "answered" (incorrectly)
    state.wordGuessed = true;
    state.defGuessed = true;

    // Show the answer
    showPuzzleResult(false, 0, puzzle);
}

// ==================== HINTS ====================
function useExtraHint() {
    if (state.extraHintUsed) return;

    const puzzle = state.puzzles[state.currentIndex];
    state.extraHintUsed = true;
    state.hintsUsed++;

    // Deduct points
    state.score = Math.max(0, state.score - 50);
    updateScoreDisplay();

    // Show extra hint
    dom.letterHint.textContent = puzzle.extraHint;
    dom.letterHint.style.color = 'var(--yellow-dark)';

    // Also show first letter hint
    if (!state.wordGuessed) {
        const firstLetter = puzzle.targetWord[0];
        dom.wordInput.placeholder = `Starts with ${firstLetter}...`;
    }

    dom.extraHintBtn.disabled = true;
}

// ==================== RESULTS ====================
function showResults() {
    const percentage = state.correctCount / state.puzzles.length;

    let emoji, title;
    if (percentage === 1) {
        emoji = '🏆';
        title = 'Perfect Score!';
    } else if (percentage >= 0.8) {
        emoji = '🌟';
        title = 'Amazing!';
    } else if (percentage >= 0.6) {
        emoji = '😊';
        title = 'Great Job!';
    } else if (percentage >= 0.4) {
        emoji = '👍';
        title = 'Nice Try!';
    } else {
        emoji = '💪';
        title = 'Keep Practicing!';
    }

    dom.resultsEmoji.textContent = emoji;
    dom.resultsTitle.textContent = title;
    dom.finalScore.textContent = state.score;
    dom.statCorrect.textContent = `${state.correctCount}/${state.puzzles.length}`;
    dom.statStreak.textContent = state.bestStreak;
    dom.statHints.textContent = state.hintsUsed;

    showScreen('results-screen');

    if (percentage >= 0.6) {
        spawnConfetti();
    }
}

// ==================== UI UPDATES ====================
function updateScoreDisplay() {
    dom.scoreDisplay.textContent = state.score;
    dom.scoreDisplay.parentElement.classList.add('bounce-in');
    setTimeout(() => dom.scoreDisplay.parentElement.classList.remove('bounce-in'), 500);
}

function updateStreakDisplay() {
    dom.streakCount.textContent = state.streak;
    if (state.streak > 0) {
        dom.streakBadge.classList.add('bounce-in');
        setTimeout(() => dom.streakBadge.classList.remove('bounce-in'), 500);
    }
}

// ==================== CONFETTI ====================
function spawnConfetti() {
    const colors = ['#6C5CE7', '#00B894', '#FDCB6E', '#E17055', '#0984E3', '#FD79A8', '#55EFC4'];
    const count = 40;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'confetti-particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '-10px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (Math.random() * 8 + 5) + 'px';
        particle.style.height = (Math.random() * 8 + 5) + 'px';
        particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        particle.style.animationDuration = (Math.random() * 1.5 + 1) + 's';
        particle.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 3000);
    }
}

// ==================== UTILITIES ====================
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ==================== EVENT LISTENERS ====================
dom.playBtn.addEventListener('click', startGame);

dom.backBtn.addEventListener('click', () => {
    showScreen('start-screen');
});

dom.submitWordBtn.addEventListener('click', checkWordAnswer);

dom.wordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkWordAnswer();
    }
});

// Live letter count hint
dom.wordInput.addEventListener('input', () => {
    const puzzle = state.puzzles[state.currentIndex];
    if (!puzzle || state.wordGuessed) return;

    const answer = dom.wordInput.value.trim();
    const target = puzzle.targetWord;

    if (answer.length > 0 && !state.extraHintUsed) {
        dom.letterHint.textContent = `${target.length} letters`;
        dom.letterHint.style.color = 'var(--purple)';
    } else if (!state.extraHintUsed) {
        dom.letterHint.textContent = '';
    }
});

dom.extraHintBtn.addEventListener('click', useExtraHint);

dom.skipBtn.addEventListener('click', skipPuzzle);

// Event delegation for the "Next Puzzle" button inside the result overlay
// (button is created dynamically via innerHTML, so we delegate from the overlay)
dom.resultOverlay.addEventListener('click', (e) => {
    const btn = e.target.closest('#next-puzzle-btn');
    if (btn) {
        dom.resultOverlay.classList.remove('active');
        nextPuzzle();
    }
});

dom.playAgainBtn.addEventListener('click', startGame);

dom.menuBtn.addEventListener('click', () => {
    showScreen('start-screen');
});

// Keyboard shortcut for definition choices (A, B, C, D)
document.addEventListener('keydown', (e) => {
    if (state.screen !== 'game-screen') return;
    if (document.activeElement === dom.wordInput) return; // Don't intercept typing

    const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
    const key = e.key.toLowerCase();

    if (key in keyMap) {
        selectDefinition(keyMap[key]);
    }
});

// Prevent form-style submission on Enter in input
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target === dom.wordInput) {
        e.preventDefault();
    }
});

// ==================== INIT ====================
// Nothing else needed — game starts when user clicks Play
