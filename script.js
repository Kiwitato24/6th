// FULL card deck
const deck = [
    {
        title: "The Distance",
        icon: "fa-plane",
        fortunes: [
            "Even when apart, the bond remains steady, as if invisible threads link one soul to another.",
            "Separation does not fracture love, it tempers it, revealing the resilience hidden in patience and trust.",
            "Even when miles stretch between, the hearts that truly belong together continue to grow, tethered by invisible threads.",
            "Love that survives distance shows resilience and trust."
        ]
    },
    {
        title: "The Argument",
        icon: "fa-angry",
        fortunes: [
            "This card carries the energy of challenge, where differences surface but understanding deepens through patience.",
            "Arguments are not walls but mirrors, reflecting the ways hearts learn, adjust, and grow together.",
            "Even in disagreement, love persists, reminding that tension can lead to clarity and renewed closeness.",
            "The future becomes brighter the more it involves choosing empathy, forgiveness, and honest communication."
        ]
    },
    {
        title: "The Future",
        icon: "fa-star",
        fortunes: [
            "This card carries the energy of growth. Two people learning, healing, and choosing each other again and again.",
            "The future promises alignment and growth, with challenges that strengthen rather than divide. It whispers that what is yet to come holds balance and steady warmth.",
            "The future is steady because your love is anchored.",
            "The future promises growth through understanding, where differences become lessons rather than walls. It whispers that patience nurtures connection."
        ]
    },
    {
        title: "The Gift of Diligence",
        icon: "fa-medal",
        fortunes: [
            "The Gift of Diligence shines brightest when one perseveres with both heart and mind, and she does so effortlessly.",
            "This card recognizes a strong independent woman whose dedication becomes a light to everyone around her.",
            "She is reminded to rest when she needs to, to celebrate the progress she often overlooks, and to know that her hard work is not unnoticed.",
            "This card radiates admiration. It speaks of someone who brings structure, responsibility, and heart into everything she touches."
        ]
    },
    {
        title: "The Eternal Love",
        icon: "fa-heart",
        fortunes: [
            "This card carries the energy of infinite devotion. Two hearts intertwined beyond time, loving without condition, without expectation, and without end.",            
            "You bless each other's lives more than you realize.",
            "Challenges may arise, but they only deepen the roots of your connection.",
            "What is yours will not slip away. What is meant to stay will stay effortlessly. This love is your home, your healing, your constant."
        ]
    }
];


// DOM elements
const cards = document.querySelectorAll('.card');
const drawAgainButton = document.getElementById('drawAgain');

const chimeSound = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==');

function createSpark(x, y) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    document.body.appendChild(spark);
    spark.style.animation = 'sparkAnimation 1s forwards';

    setTimeout(() => spark.remove(), 1000);
}

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Assign new full cards (title, icon, and fortune)
function drawNewFortunes() {
    // Shuffle deck
    const pickedCards = [...deck].sort(() => Math.random() - 0.5).slice(0, 3);

    // Reset cards
    cards.forEach((card, i) => {
        card.classList.remove('flipped');

        const cardFront = card.querySelector('.card-front');
        const cardIcon = cardFront.querySelector('i');
        const cardTitle = cardFront.querySelector('.card-title');

        const cardBackText = card.querySelector('.card-text');

        // Update EVERYTHING
        cardIcon.className = `fas ${pickedCards[i].icon} card-icon`;
        cardTitle.textContent = pickedCards[i].title;
        cardBackText.textContent = getRandomItem(pickedCards[i].fortunes);
    });

    // Sound + sparks
    chimeSound.play().catch(() => {});

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createSpark(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 100);
    }
}

// Flip cards
cards.forEach(card => {
    card.addEventListener('click', function () {
        this.classList.toggle('flipped');

        if (this.classList.contains('flipped')) {
            chimeSound.play().catch(() => {});

            const rect = this.getBoundingClientRect();
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createSpark(
                        rect.left + Math.random() * rect.width,
                        rect.top + Math.random() * rect.height
                    );
                }, i * 200);
            }
        }
    });
});
drawAgainButton.addEventListener('click', drawNewFortunes);
drawNewFortunes();