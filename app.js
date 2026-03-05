// ---------- Data ----------

const products = [
    {
        id: 1,
        name: "Shea Butter Hand Cream",
        brand: "L'Occitane",
        image: "images/loccitane_cream_1772696867439.png",
        description: "A super-smoothing synergy of 20% Shea Butter, honey, and sweet almond extract.",
        concern: "dryness",
        texture: "rich",
        fragrance: "yes",
        scent_profile: "floral",
        budget: "high",
        link: "https://www.loccitane.com/en-us/shea-butter-hand-cream-01MA150K22.html",
        price: "$30.00"
    },
    {
        id: 2,
        name: "Norwegian Formula Hand Cream",
        brand: "Neutrogena",
        image: "images/neutrogena_cream_1772696887812.png",
        description: "Clinically proven, highly concentrated formula to heal dry, rough hands.",
        concern: "cracked",
        texture: "balm",
        fragrance: "no",
        scent_profile: "none",
        budget: "low",
        link: "https://www.neutrogena.com/products/skincare/norwegian-formula-hand-cream/6801295.html",
        price: "$6.00"
    },
    {
        id: 3,
        name: "Therapeutic Hand Cream",
        brand: "CeraVe",
        image: "images/cerave_cream_1772696911605.png",
        description: "Formulated with 3 essential ceramides and hyaluronic acid to protect the skin barrier.",
        concern: "sensitivity",
        texture: "rich",
        fragrance: "no",
        scent_profile: "none",
        budget: "low",
        link: "https://www.cerave.com/skincare/moisturizers/therapeutic-hand-cream",
        price: "$11.00"
    },
    {
        id: 4,
        name: "Ultimate Strength Hand Salve",
        brand: "Kiehl's",
        image: "images/kiehls_cream_1772696968889.png",
        description: "A heavy-duty moisture treatment formulated for the driest, most active hands.",
        concern: "cracked",
        texture: "balm",
        fragrance: "essential",
        scent_profile: "herbal",
        budget: "medium",
        link: "https://www.kiehls.com/body/hand-creams-and-foot-creams/ultimate-strength-hand-salve/522.html",
        price: "$24.00"
    },
    {
        id: 5,
        name: "Resurrection Aromatique Hand Balm",
        brand: "Aesop",
        image: "https://www.aesop.com/u1/medias/Aesop-Body-Resurrection-Aromatique-Hand-Balm-75mL-large.png",
        description: "A blend of fragrant botanicals and skin-softening emollients that delivers rich hydration.",
        concern: "dryness",
        texture: "lightweight",
        fragrance: "essential",
        scent_profile: "woody",
        budget: "high",
        link: "https://www.aesop.com/us/p/body-hand/hand-and-body-gifts/resurrection-aromatique-hand-balm/",
        price: "$33.00"
    },
    {
        id: 6,
        name: "Working Hands",
        brand: "O'Keeffe's",
        image: "images/okeeffes.jpg",
        description: "Concentrated hand cream that heals, relieves and repairs extremely dry, cracked hands.",
        concern: "cracked",
        texture: "balm",
        fragrance: "no",
        scent_profile: "none",
        budget: "low",
        link: "https://okeeffescompany.com/products/working-hands",
        price: "$8.00"
    },
    {
        id: 7,
        name: "Glossier Hand Cream",
        brand: "Glossier",
        image: "https://www.sephora.com/productimages/product/p504505-av-02-zoom.jpg",
        description: "Super dose of moisture in a fast-absorbing cream, beautifully packaged.",
        concern: "dryness",
        texture: "lightweight",
        fragrance: "yes",
        scent_profile: "fresh",
        budget: "medium",
        link: "https://www.glossier.com/products/hand-cream",
        price: "$18.00"
    },
    {
        id: 8,
        name: "Handscreen SPF 40",
        brand: "Supergoop!",
        image: "images/supergoop.jpg",
        description: "A fast-absorbing, daily hand moisturizer with broad spectrum sun protection.",
        concern: "anti-aging",
        texture: "lightweight",
        fragrance: "no",
        scent_profile: "none",
        budget: "medium",
        link: "https://supergoop.com/products/handscreen-spf-40",
        price: "$14.00"
    }
];

const questions = [
    {
        id: 'concern',
        text: 'What is your primary hand concern?',
        options: [
            { label: 'General Dryness', value: 'dryness', icon: 'bx-water' },
            { label: 'Eczema / Sensitivity', value: 'sensitivity', icon: 'bx-leaf' },
            { label: 'Severely Cracked', value: 'cracked', icon: 'bx-band-aid' },
            { label: 'Aging & Sun Protection', value: 'anti-aging', icon: 'bx-sun' }
        ]
    },
    {
        id: 'texture',
        text: 'What kind of texture do you prefer?',
        options: [
            { label: 'Lightweight & Fast', value: 'lightweight', icon: 'bx-wind' },
            { label: 'Rich & Creamy', value: 'rich', icon: 'bx-droplet' },
            { label: 'Thick Salve or Balm', value: 'balm', icon: 'bx-layer' }
        ]
    },
    {
        id: 'fragrance',
        text: 'Do you like fragrance in your skincare?',
        options: [
            { label: 'Yes, I love scents', value: 'yes', icon: 'bx-spa' },
            { label: 'No, fragrance-free', value: 'no', icon: 'bx-x-circle' },
            { label: 'Only essential oils', value: 'essential', icon: 'bx-droplet-half' }
        ]
    },
    {
        id: 'scent_profile',
        text: 'If you prefer scents, what profile do you like?',
        options: [
            { label: 'Clean & Fresh', value: 'fresh', icon: 'bx-wind' },
            { label: 'Floral & Sweet', value: 'floral', icon: 'bx-spa' },
            { label: 'Woody & Earthy', value: 'woody', icon: 'bx-tree' },
            { label: 'Herbal & Aromatic', value: 'herbal', icon: 'bx-leaf' },
            { label: 'I prefer no scent', value: 'none', icon: 'bx-x-circle' }
        ]
    },
    {
        id: 'budget',
        text: 'What is your preferred budget range?',
        options: [
            { label: 'Under $15', value: 'low', icon: 'bx-coin' },
            { label: '$15 - $25', value: 'medium', icon: 'bx-wallet' },
            { label: 'Over $25 (Luxury)', value: 'high', icon: 'bx-diamond' }
        ]
    }
];

// ---------- State ----------
let currentQuestionIndex = 0;
let userAnswers = {};

// ---------- DOM Elements ----------
const views = {
    welcome: document.getElementById('view-welcome'),
    quiz: document.getElementById('view-quiz'),
    loading: document.getElementById('view-loading'),
    results: document.getElementById('view-results')
};

const quizHeaderNum = document.getElementById('question-num');
const quizQuestionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const btnPrev = document.getElementById('btn-prev');
const resultsContainer = document.getElementById('results-container');

// ---------- Functions ----------

function switchView(viewName) {
    Object.values(views).forEach(view => {
        view.classList.add('hidden');
        view.classList.remove('active');
    });
    views[viewName].classList.remove('hidden');
    views[viewName].classList.add('active');
}

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = {};
    renderQuestion();
    switchView('quiz');
}

function resetApp() {
    switchView('welcome');
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    quizHeaderNum.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    quizQuestionText.textContent = q.text;

    // Progress Bar Update
    const progressPerc = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progressPerc}%`;

    // Back Button State
    btnPrev.disabled = currentQuestionIndex === 0;

    // Render Options
    optionsContainer.innerHTML = '';
    q.options.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option-card';
        // if previously answered
        if (userAnswers[q.id] === opt.value) {
            div.classList.add('selected');
        }

        div.innerHTML = `
            <i class='bx ${opt.icon}'></i>
            <h3>${opt.label}</h3>
        `;

        div.onclick = () => selectOption(q.id, opt.value, div);
        optionsContainer.appendChild(div);
    });
}

function selectOption(questionId, value, element) {
    // Visual feedback
    const cards = optionsContainer.querySelectorAll('.option-card');
    cards.forEach(c => c.classList.remove('selected'));
    element.classList.add('selected');

    // Save answer
    userAnswers[questionId] = value;

    // Auto advance after short delay for better UX
    setTimeout(() => {
        nextQuestion();
    }, 400);
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    switchView('loading');

    // Simulate API call or complex processing
    setTimeout(() => {
        calculateResults();
        switchView('results');
    }, 2000);
}

function calculateResults() {
    // Scoring system
    let scoredProducts = products.map(product => {
        let score = 0;
        let matchTags = [];

        // Match weights
        if (product.concern === userAnswers.concern) { score += 40; matchTags.push("Perfect for Concern"); }
        if (product.texture === userAnswers.texture) { score += 20; matchTags.push("Preferred Texture"); }
        if (product.fragrance === userAnswers.fragrance) { score += 15; }
        // Match specific scent profile (added 15 pts)
        if (product.scent_profile === userAnswers.scent_profile) { score += 15; matchTags.push("Scent Match"); }
        if (product.budget === userAnswers.budget) { score += 20; }

        return {
            ...product,
            score,
            matchPercent: Math.min(score + Math.floor(Math.random() * 10), 99), // Little fuzziness for realistic feels
            bestTag: matchTags.length > 0 ? matchTags[0] : "Great Alternative"
        };
    });

    // Sort logic
    scoredProducts.sort((a, b) => b.score - a.score);

    // Get Top 3
    const topMatches = scoredProducts.slice(0, 3);

    renderResults(topMatches);
}

function renderResults(matches) {
    resultsContainer.innerHTML = '';

    matches.forEach((product, index) => {
        const isTopMatch = index === 0;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="img-container">
                ${isTopMatch ? '<span class="match-badge">Top Match</span>' : ''}
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="${product.link}" target="_blank" rel="noopener" class="btn-buy">Buy Now</a>
                </div>
            </div>
        `;
        resultsContainer.appendChild(card);
    });
}

// Initial script execution space
document.addEventListener("DOMContentLoaded", () => {
    // any initialization if needed
});
