// app.js

// --- 1. Comprehensive Connectors Data ---
const linkingPhrases = [
    { word: "Furthermore", category: "adding", desc: "Adds additional information to support your point.", example: "Studying abroad improves language skills. Furthermore, it fosters independence." },
    { word: "Moreover", category: "adding", desc: "Introduces a new, related point that supports the main argument.", example: "Regular exercise reduces stress. Moreover, it strengthens the immune system." },
    { word: "In addition", category: "adding", desc: "Introduces another argument or fact.", example: "The museum offers free guided tours. In addition, it hosts weekend workshops." },
    { word: "Additionally", category: "adding", desc: "Used to add an extra point or piece of information.", example: "The new city park provides green space. Additionally, it features children's playgrounds." },
    { word: "As well as this", category: "adding", desc: "Connects two related ideas together.", example: "She is a skilled public speaker. As well as this, she writes articles." },
    { word: "Not only that, but also", category: "adding", desc: "Emphasizes two strong points.", example: "Solar panels not only generate clean energy, but also lower utility bills." },
    { word: "What is more", category: "adding", desc: "Introduces an even more important point.", example: "Public transportation is cheap. What is more, it helps reduce traffic congestion." },
    { word: "For example", category: "example", desc: "Introduces a specific instance of your point.", example: "Many countries rely on renewable energy. For example, Denmark produces wind power." },
    { word: "For instance", category: "example", desc: "Similar to 'for example', introduces a concrete case.", example: "Automating tasks can save time. For instance, smart appliances handle household chores." },
    { word: "Such as", category: "example", desc: "Introduces examples within a sentence (cannot start a sentence).", example: "Big cities face serious issues such as pollution and high housing costs." },
    { word: "To illustrate", category: "example", desc: "Introduces a descriptive example or scenario to explain a point.", example: "Fossil fuels harm the climate. To illustrate, emissions have caused global temperatures to rise." },
    { word: "Namely", category: "example", desc: "Introduces specific details or identities of what was just mentioned.", example: "The school has two main objectives, namely to improve literacy and digital skills." },
    { word: "However", category: "contrast", desc: "Introduces a contrasting point. Always offset with commas.", example: "Technology connects people globally. However, it can also lead to social isolation." },
    { word: "On the other hand", category: "contrast", desc: "Presents an alternative viewpoint.", example: "Working from home saves travel time. On the other hand, it can blur work-life boundaries." },
    { word: "Nevertheless", category: "contrast", desc: "Introduces a contrasting point despite what was previously said.", example: "The project was highly complex. Nevertheless, the team finished it on schedule." },
    { word: "Nonetheless", category: "contrast", desc: "Similar to 'nevertheless', meaning 'in spite of that'.", example: "The economy is slow. Nonetheless, consumer spending remains high." },
    { word: "In contrast", category: "contrast", desc: "Compares two very different situations.", example: "Private cars are comfortable. In contrast, buses are much cheaper." },
    { word: "Whereas", category: "contrast", desc: "Connects two contrasting ideas in one sentence.", example: "Some people prefer living in cities, whereas others love rural life." },
    { word: "While", category: "contrast", desc: "Connects two contrasting statements.", example: "While online classes offer flexibility, physical classrooms encourage active debate." },
    { word: "Although", category: "contrast", desc: "Introduces a concession or contrasting fact.", example: "Although plastics are cheap to make, they cause severe environmental pollution." },
    { word: "Even though", category: "contrast", desc: "A stronger version of 'although' to emphasize contrast.", example: "Even though diets are healthy, regular physical activity is still essential." },
    { word: "Despite", category: "contrast", desc: "Followed by a noun or gerund, shows contrast.", example: "Despite the high cost of rent, many young people choose to live in capitals." },
    { word: "In spite of", category: "contrast", desc: "Followed by a noun, identical in usage to 'despite'.", example: "In spite of strict rules, some citizens still bypass environmental guidelines." },
    { word: "Because", category: "reason", desc: "Links a statement with its reason.", example: "Governments should fund public transport because it reduces carbon emissions." },
    { word: "Since", category: "reason", desc: "Used to explain the reason behind a fact.", example: "Since fresh food is healthier than processed items, tax on fast food should rise." },
    { word: "Due to", category: "reason", desc: "Followed by a noun. Means 'caused by'.", example: "Air pollution is worsening due to the growing number of private vehicles." },
    { word: "Owing to", category: "reason", desc: "Similar to 'due to', means because of.", example: "Owing to the economic crisis, government spending on space exploration fell." },
    { word: "This is because", category: "reason", desc: "Starts a sentence to explain the previous statement's cause.", example: "Many species are going extinct. This is because their natural habitats are destroyed." },
    { word: "Therefore", category: "result", desc: "Introduces a logical consequence or conclusion.", example: "Fast food leads to obesity. Therefore, schools should ban junk food vendors." },
    { word: "Thus", category: "result", desc: "Shows how a result naturally follows from a fact.", example: "Cycling emits no gas. Thus, encouraging bikes improves urban air quality." },
    { word: "As a result", category: "result", desc: "Introduces the outcome of an action or event.", example: "Reforestation absorbs carbon. As a result, global warming can be slowed." },
    { word: "Consequently", category: "result", desc: "Introduces a result that directly follows.", example: "Students rely heavily on calculators. Consequently, their basic math skills degrade." },
    { word: "Hence", category: "result", desc: "Formal term for 'therefore' or 'as a result'.", example: "AI improves efficiency; hence, many businesses are adopting automation." },
    { word: "So", category: "result", desc: "Informal, connects clause to result (use sparingly in writing).", example: "Taxes rose, so people started purchasing fewer luxury items." },
    { word: "In my opinion", category: "opinion", desc: "A standard way to state your stance.", example: "In my opinion, governments must make university education free." },
    { word: "I believe that", category: "opinion", desc: "Expresses a firm personal belief.", example: "I believe that protecting natural habitats is our collective duty." },
    { word: "I think that", category: "opinion", desc: "A basic way to state your opinion (prefer 'I believe that').", example: "I think that technology has improved the quality of human life." },
    { word: "From my point of view", category: "opinion", desc: "Expresses your view based on your perspective.", example: "From my point of view, excessive homework harms children's development." },
    { word: "It seems to me that", category: "opinion", desc: "Expresses a moderate or tentative opinion.", example: "It seems to me that media channels focus too much on negative news." },
    { word: "Personally, I believe", category: "opinion", desc: "Emphasizes personal conviction.", example: "Personally, I believe that rehabilitation works better than severe prison cells." },
    { word: "Similarly", category: "similarity", desc: "Compares two similar actions or situations.", example: "Reading books expands knowledge. Similarly, watching documentaries is educational." },
    { word: "Likewise", category: "similarity", desc: "Connects two similar points.", example: "Governments must ban single-use plastic bags. Likewise, citizens should avoid plastic cups." },
    { word: "In the same way", category: "similarity", desc: "Compares matching methods or viewpoints.", example: "Physical exercise keeps the body fit. In the same way, solving puzzles aids the brain." },
    { word: "Equally", category: "similarity", desc: "States that two points hold equal importance.", example: "Teachers play a big role. Equally, parents are key to a child's upbringing." },
    { word: "Clearly", category: "emphasis", desc: "Draws attention to an obvious fact.", example: "Clearly, banning smoking in public places protects non-smokers' health." },
    { word: "Obviously", category: "emphasis", desc: "Highlights an undisputed point (use carefully).", example: "Obviously, clean water access is critical for preventing diseases." },
    { word: "In fact", category: "emphasis", desc: "Introduces details to support or correct a statement.", example: "The ban was highly criticized. In fact, it led to a 20% drop in carbon emissions." },
    { word: "Indeed", category: "emphasis", desc: "Confirms and strengthens the preceding statement.", example: "Education is powerful. Indeed, it is the best tool for eliminating poverty." },
    { word: "Undoubtedly", category: "emphasis", desc: "Expresses complete certainty.", example: "Undoubtedly, rising global temperatures represent a threat to life." },
    { word: "It is important to note that", category: "emphasis", desc: "Draws the reader's attention to a vital detail.", example: "It is important to note that renewable energy sources are inexhaustible." },
    { word: "In conclusion", category: "conclusion", desc: "The standard and most recommended way to start the final paragraph.", example: "In conclusion, although space missions are costly, their discoveries justify the investment." },
    { word: "To conclude", category: "conclusion", desc: "Introduces the final summary.", example: "To conclude, parenting classes are helpful but should not be mandatory." },
    { word: "To sum up", category: "conclusion", desc: "Summarizes the arguments (slightly informal, 'In conclusion' is preferred).", example: "To sum up, both self-study and classrooms are useful for learners." },
    { word: "Overall", category: "conclusion", desc: "Draws a broad final summary statement.", example: "Overall, the advantages of remote working outweigh the isolation disadvantages." },
    { word: "On the whole", category: "conclusion", desc: "Expresses a general, broad opinion in conclusion.", example: "On the whole, globalization has fostered understanding between different cultures." },
    { word: "All things considered", category: "conclusion", desc: "Summarizes the overall situation.", example: "All things considered, banning private cars in cities is a positive move." }
];

// --- 2. Essay Types Blueprints Data ---
const essayTypes = {
    opinion: {
        title: "Opinion Essay (Agree or Disagree)",
        desc: "Requires you to state a clear stance (agree, disagree, or partial) and support it throughout the essay.",
        structure: [
            { name: "Introduction", time: "5-7 mins", details: "1. Paraphrase the prompt.\n2. State your thesis clearly (e.g., 'I completely agree/disagree with this view because...')." },
            { name: "Body Paragraph 1", time: "12-15 mins", details: "1. Topic sentence (First reason for your opinion).\n2. Explanation/Elaboration.\n3. Specific Example.\n4. Concluding sentence linking back to thesis." },
            { name: "Body Paragraph 2", time: "12-15 mins", details: "1. Topic sentence (Second reason for your opinion).\n2. Explanation/Elaboration.\n3. Specific Example.\n4. Concluding sentence." },
            { name: "Conclusion", time: "3-5 mins", details: "1. Restate your thesis statement in different words.\n2. Summarize the main points from Body Paragraphs.\n3. Final warning, prediction, or recommendation." }
        ],
        tips: "Avoid changing your position mid-essay. A one-sided approach (fully agree or fully disagree) is often easiest to structure clearly under time pressure."
    },
    discussion: {
        title: "Discussion Essay (Discuss Both Views)",
        desc: "Requires you to examine both sides of the argument objectively and present your own opinion clearly.",
        structure: [
            { name: "Introduction", time: "5-7 mins", details: "1. Paraphrase the prompt showing both sides exist.\n2. State your opinion (e.g., 'While some argue X, I believe Y because...')." },
            { name: "Body Paragraph 1 (Side A)", time: "12-15 mins", details: "1. Topic sentence outlining the arguments of the first view.\n2. Explain why people support this view.\n3. Example supporting this side." },
            { name: "Body Paragraph 2 (Side B & Your View)", time: "12-15 mins", details: "1. Topic sentence outlining the second view (which you support).\n2. Explain why this side holds merit.\n3. Example and explanation of your stance." },
            { name: "Conclusion", time: "3-5 mins", details: "1. Summarize both views.\n2. Restate your clear opinion in a final sentence." }
        ],
        tips: "Ensure you dedicate equal weight to both paragraphs. Do not ignore the side you disagree with; explain it before showing why yours is better."
    },
    advantages: {
        title: "Advantages & Disadvantages Essay",
        desc: "Requires you to describe the benefits and drawbacks of a phenomenon, and state if one outweighs the other.",
        structure: [
            { name: "Introduction", time: "5-7 mins", details: "1. Paraphrase the prompt.\n2. State your thesis (e.g., 'This essay will discuss the advantages and disadvantages, but I believe the benefits outweigh the drawbacks.')." },
            { name: "Body Paragraph 1 (Advantages)", time: "12-15 mins", details: "1. Topic sentence outlining the primary advantage.\n2. Explain the mechanism and benefits.\n3. State secondary advantage or present a concrete example." },
            { name: "Body Paragraph 2 (Disadvantages)", time: "12-15 mins", details: "1. Topic sentence outlining the primary drawback.\n2. Explain the consequences/harm.\n3. Provide an example or secondary disadvantage." },
            { name: "Conclusion", time: "3-5 mins", details: "1. Summarize the key benefits and drawbacks.\n2. Restate your final verdict on which side outweighs the other." }
        ],
        tips: "Check the prompt wording. If it asks 'Do the advantages outweigh the disadvantages?', you must answer this directly in the introduction and conclusion."
    },
    problem: {
        title: "Problem & Solution Essay",
        desc: "Requires you to explain why a specific problem exists and propose realistic solutions to resolve it.",
        structure: [
            { name: "Introduction", time: "5-7 mins", details: "1. Paraphrase the prompt outlining the problem.\n2. Thesis statement (e.g., 'This essay will examine the causes of this issue and suggest potential solutions.')." },
            { name: "Body Paragraph 1 (Causes/Problems)", time: "12-15 mins", details: "1. Topic sentence (State the main causes of the problem).\n2. Elaborate on why/how these causes lead to the issue.\n3. Give an example or state secondary cause." },
            { name: "Body Paragraph 2 (Solutions)", time: "12-15 mins", details: "1. Topic sentence (State the primary solution, linked to the causes).\n2. Explain how this solution works.\n3. State who must execute the solution and give an example." },
            { name: "Conclusion", time: "3-5 mins", details: "1. Summarize the main problems/causes.\n2. Summarize the proposed solutions and end with a positive prediction or call to action." }
        ],
        tips: "Make sure your solutions match your problems. If your problem is 'high cost', your solution should address how to reduce that cost."
    },
    double: {
        title: "Double Question (Two-Part Question)",
        desc: "Requires you to address two distinct questions directly, devoting one body paragraph to each question.",
        structure: [
            { name: "Introduction", time: "5-7 mins", details: "1. Paraphrase the general context of the prompt.\n2. State your thesis answering both questions directly in one or two sentences." },
            { name: "Body Paragraph 1 (Question 1)", time: "12-15 mins", details: "1. Topic sentence answering the first question directly.\n2. Explain and elaborate on your answer.\n3. Give a supporting example." },
            { name: "Body Paragraph 2 (Question 2)", time: "12-15 mins", details: "1. Topic sentence answering the second question directly.\n2. Explain and elaborate on your answer.\n3. Provide an example." },
            { name: "Conclusion", time: "3-5 mins", details: "1. Summarize the answers to both questions.\n2. End with a broad final concluding sentence." }
        ],
        tips: "Ensure both questions get equal attention. Do not write a short paragraph for one and a massive paragraph for the other."
    }
};

// --- 3. Topic Prompts & Comprehensive Content (50 Prompts Database) ---
// Pre-wrapped linking words with highlight-connector, and vocab words with highlight-vocab inside sampleAnswer
const topicsData = {
    ...essaysPart1,
    ...essaysPart2,
    ...essaysPart3
};

// --- 4. Application State Variables ---
let currentTheme = localStorage.getItem('theme') || 'dark';
let activeSection = 'dashboard';
let activeTopicKey = 'education';
let selectedPromptText = "";
let timerInterval = null;
let timerSeconds = 2400; // 40 minutes

// --- 5. DOM Elements and Event Listeners ---
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    setupRouting();
    renderConnectorsList();
    renderTopicsMenu();
    loadActiveTopicPrompts();
    setupSandbox();

    // Event listeners
    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    
    // Setup modal event details
    const phraseModalEl = document.getElementById('phraseDetailModal');
    if (phraseModalEl) {
        phraseModalEl.addEventListener('show.bs.modal', function (event) {
            const button = event.relatedTarget;
            const word = button.getAttribute('data-word');
            const data = linkingPhrases.find(p => p.word === word);
            if (data) {
                document.getElementById('modalPhraseWord').innerText = data.word;
                document.getElementById('modalPhraseCat').innerText = capitalize(data.category);
                document.getElementById('modalPhraseDesc').innerText = data.desc;
                document.getElementById('modalPhraseExample').innerText = data.example;
            }
        });
    }
});

// --- 6. Core Functions ---

function initTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    const themeIcon = document.getElementById("themeIcon");
    if (currentTheme === 'light') {
        themeIcon.classList.replace("bi-sun", "bi-moon");
    } else {
        themeIcon.classList.replace("bi-moon", "bi-sun");
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    initTheme();
}

function setupRouting() {
    const navLinks = document.querySelectorAll(".nav-link-custom");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            
            const target = link.getAttribute("data-target");
            showSection(target);
        });
    });
}

function showSection(sectionId) {
    activeSection = sectionId;
    const sections = document.querySelectorAll(".app-section");
    sections.forEach(sec => {
        if (sec.id === `${sectionId}Section`) {
            sec.classList.remove("d-none");
            sec.classList.add("animate-fade-in");
        } else {
            sec.classList.add("d-none");
            sec.classList.remove("animate-fade-in");
        }
    });

    if (sectionId === 'sandbox') {
        if (!selectedPromptText) {
            const firstTopic = Object.keys(topicsData)[0];
            const firstPrompt = topicsData[firstTopic].prompts[0];
            loadPromptIntoSandbox(firstPrompt.text, firstTopic, 0);
        }
    }
}

function renderConnectorsList(filterCategory = "all", searchQuery = "") {
    const container = document.getElementById("phrasesGridContainer");
    if (!container) return;
    
    container.innerHTML = "";
    
    const filtered = linkingPhrases.filter(p => {
        const catMatch = (filterCategory === "all" || p.category === filterCategory);
        const searchMatch = p.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return catMatch && searchMatch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-12 text-center text-muted my-5">No linking phrases found. Try adjusting filters.</div>`;
        return;
    }

    filtered.forEach(p => {
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4 mb-3";
        col.innerHTML = `
            <div class="custom-card phrase-card-interactive" data-bs-toggle="modal" data-bs-target="#phraseDetailModal" data-word="${p.word}" style="cursor:pointer;">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <h5 class="mb-0 text-info fw-bold">${p.word}</h5>
                    <span class="badge bg-secondary text-capitalize" style="font-size: 0.75rem;">${p.category}</span>
                </div>
                <p class="text-secondary text-truncate small">${p.desc}</p>
                <div class="small text-success text-truncate mt-2"><i class="bi bi-chat-quote-fill me-1"></i> "${p.example}"</div>
            </div>
        `;
        container.appendChild(col);
    });

    const catFilters = document.querySelectorAll(".cat-filter-btn");
    catFilters.forEach(btn => {
        btn.onclick = () => {
            catFilters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const cat = btn.getAttribute("data-cat");
            renderConnectorsList(cat, document.getElementById("connectorSearchInput").value);
        };
    });

    const searchInput = document.getElementById("connectorSearchInput");
    if (searchInput) {
        searchInput.oninput = (e) => {
            const activeBtn = document.querySelector(".cat-filter-btn.active");
            const activeCat = activeBtn ? activeBtn.getAttribute("data-cat") : "all";
            renderConnectorsList(activeCat, e.target.value);
        };
    }
}

function renderTopicsMenu() {
    const list = document.getElementById("topicsListMenu");
    if (!list) return;
    list.innerHTML = "";

    Object.keys(topicsData).forEach((key) => {
        const item = topicsData[key];
        const a = document.createElement("a");
        a.href = "#";
        a.className = `list-group-item list-group-item-action ${key === activeTopicKey ? 'active' : ''}`;
        a.innerHTML = `<i class="bi ${item.icon} me-2 text-info"></i> ${item.name}`;
        a.onclick = (e) => {
            e.preventDefault();
            document.querySelectorAll("#topicsListMenu .list-group-item").forEach(el => el.classList.remove("active"));
            a.classList.add("active");
            activeTopicKey = key;
            loadActiveTopicPrompts();
        };
        list.appendChild(a);
    });
}

function loadActiveTopicPrompts() {
    const container = document.getElementById("topicPromptsContainer");
    if (!container) return;
    container.innerHTML = "";

    const topic = topicsData[activeTopicKey];
    topic.prompts.forEach((p, idx) => {
        const div = document.createElement("div");
        div.className = "p-2 border-bottom position-relative hover-bg";
        div.style.cursor = "pointer";
        div.innerHTML = `
            <div class="fw-semibold text-primary mb-1" style="font-size: 0.85rem;">${p.type}</div>
            <div class="text-secondary mb-2 text-truncate" style="font-size: 0.78rem;" title="${p.text}">${p.text}</div>
            <div class="d-flex justify-content-between align-items-center">
                <span class="badge bg-success-subtle text-success border" style="font-size: 0.68rem; padding: 0.15rem 0.35rem;">Full Answer + Vocab</span>
                <button class="btn btn-sm btn-outline-info load-sandbox-btn" style="font-size: 0.68rem; padding: 0.15rem 0.35rem;">Select Prompt <i class="bi bi-arrow-right"></i></button>
            </div>
        `;
        div.querySelector(".load-sandbox-btn").onclick = (e) => {
            e.stopPropagation();
            loadPromptIntoSandbox(p.text, activeTopicKey, idx);
            showSection('sandbox');
        };
        div.onclick = () => {
            loadPromptIntoSandbox(p.text, activeTopicKey, idx);
            showSection('sandbox');
        };
        container.appendChild(div);
    });
}

function loadPromptIntoSandbox(promptText, topicKey, idx) {
    selectedPromptText = promptText;
    document.getElementById("sandboxPromptDisplay").innerText = promptText;
    
    const promptData = topicsData[topicKey].prompts[idx];
    document.getElementById("promptTypeDisplay").innerText = promptData.type;

    // Reset writing area, counts
    document.getElementById("sandboxTextarea").value = "";
    document.getElementById("wordCounter").innerText = "0";
    document.getElementById("estimatedBand").innerText = "Under 250 words";
    resetTimer();
    renderPhrasesChecklist();

    // Reset tabs view - go to first tab (Brainstorm Board) without bootstrap JS dependency
    document.querySelectorAll("#sandboxInfoTabs button").forEach(b => b.classList.remove("active"));
    document.querySelectorAll("#sandboxInfoTabsContent .tab-pane").forEach(p => p.classList.remove("show", "active"));
    const firstTabBtn = document.getElementById("tab-brainstorm-tab");
    const firstTabPane = document.getElementById("tab-brainstorm");
    if (firstTabBtn && firstTabPane) {
        firstTabBtn.classList.add("active");
        firstTabPane.classList.add("show", "active");
    }

    // Populate Tab Contents
    if (promptData) {
        // Tab 1: Brainstorm Board
        let prosHtml = promptData.ideas.for.map(i => `<li>${i}</li>`).join("");
        let consHtml = promptData.ideas.against ? promptData.ideas.against.map(i => `<li>${i}</li>`).join("") : "";
        let consTitle = promptData.ideas.against ? "Arguments Against (বিপক্ষে যুক্তি)" : "Proposed Solutions (সমাধানসমূহ)";
        
        document.getElementById("tab-brainstorm").innerHTML = `
            <div class="row animate-fade-in">
                <div class="col-md-6 mb-3">
                    <div class="pro-con-header text-success fw-bold"><i class="bi bi-check-circle-fill me-1"></i> Arguments For (পক্ষে যুক্তি)</div>
                    <ul class="pro-list text-secondary small">${prosHtml}</ul>
                </div>
                <div class="col-md-6 mb-3">
                    <div class="pro-con-header text-warning fw-bold"><i class="bi bi-x-circle-fill me-1"></i> ${consTitle}</div>
                    <ul class="con-list text-secondary small">${consHtml || "See model answer for complete outline details."}</ul>
                </div>
            </div>
        `;

        // Tab 2: Model Essay (highlighting words pre-wrapped)
        const cleanEssayText = promptData.sampleAnswer.replace(/<[^>]*>/g, ' ');
        const actualWordCount = cleanEssayText.trim().split(/\s+/).filter(w => w.length > 0).length;

        document.getElementById("tab-essay").innerHTML = `
            <div class="animate-fade-in p-1">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <h6 class="fw-bold text-success mb-0" style="font-size: 0.95rem;"><i class="bi bi-file-earmark-text-fill"></i> Model Answer (Band 7.5 - 8.0)</h6>
                    <span class="badge bg-secondary-subtle text-secondary border font-monospace" style="font-size: 0.72rem;">Word count: ${actualWordCount} words</span>
                </div>
                <div class="p-2.5 bg-secondary-subtle border rounded-3 text-secondary lh-lg" style="white-space: pre-line; font-size: 0.92rem; line-height: 1.5;">
                    ${promptData.sampleAnswer}
                </div>
                <div class="mt-2 d-flex flex-wrap gap-2 small" style="font-size: 0.78rem;">
                    <div><span class="highlight-connector px-1.5 py-0.5 me-1" style="font-size: 0.75rem;">Connector</span> Linking Phrases</div>
                    <div><span class="highlight-vocab px-1.5 py-0.5 me-1" style="font-size: 0.75rem;">Vocabulary</span> Key Topic Words</div>
                </div>
            </div>
        `;

        // Tab 3: Essay Breakdown
        document.getElementById("tab-breakdown").innerHTML = `
            <div class="animate-fade-in p-1">
                <h6 class="fw-bold text-info mb-2" style="font-size: 0.95rem;"><i class="bi bi-diagram-3-fill"></i> Paragraph-by-Paragraph Analysis</h6>
                <div class="text-secondary lh-lg" style="white-space: pre-line; font-size: 0.88rem; line-height: 1.5;">
                    ${promptData.breakdown}
                </div>
            </div>
        `;

        // Tab 4: Vocabulary Bank (Dynamic list with Bengali meanings, English synonyms and examples)
        let vocabRowsHtml = promptData.vocab.map(v => `
            <tr>
                <td class="fw-bold text-success">${v.word}</td>
                <td>${v.meaning}</td>
                <td class="text-info">${v.synonym}</td>
                <td class="text-secondary small">"${v.example}"</td>
            </tr>
        `).join("");

        document.getElementById("tab-vocab").innerHTML = `
            <div class="animate-fade-in table-responsive">
                <table class="table table-borderless sandbox-vocab-table align-middle">
                    <thead>
                        <tr>
                            <th>Academic Word</th>
                            <th>Bengali Meaning</th>
                            <th>Synonym</th>
                            <th>Context Example</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${vocabRowsHtml}
                    </tbody>
                </table>
            </div>
        `;
    }
}

function renderEssayBlueprint(typeKey) {
    const data = essayTypes[typeKey];
    if (!data) return;

    document.querySelectorAll(".blueprint-btn").forEach(b => {
        b.classList.remove("active");
        if (b.getAttribute("data-type") === typeKey) {
            b.classList.add("active");
        }
    });

    document.getElementById("blueprintTitle").innerText = data.title;
    document.getElementById("blueprintDesc").innerText = data.desc;
    document.getElementById("blueprintTips").innerText = data.tips;

    const stepsContainer = document.getElementById("blueprintStepsContainer");
    stepsContainer.innerHTML = "";
    
    data.structure.forEach((step, idx) => {
        const stepDiv = document.createElement("div");
        stepDiv.className = "step-card animate-fade-in";
        stepDiv.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="step-number">Step ${idx+1}: ${step.name}</span>
                <span class="badge bg-secondary-subtle text-info border font-monospace"><i class="bi bi-clock me-1"></i> ${step.time}</span>
            </div>
            <p class="text-secondary small mb-0" style="white-space: pre-line;">${step.details}</p>
        `;
        stepsContainer.appendChild(stepDiv);
    });
}
window.renderEssayBlueprint = renderEssayBlueprint;

// --- 7. Sandbox Writing Interface Mechanics ---

function setupSandbox() {
    const textarea = document.getElementById("sandboxTextarea");
    if (!textarea) return;

    textarea.addEventListener("input", () => {
        const text = textarea.value;
        const words = text.trim().split(/\s+/).filter(Boolean);
        const count = words.length;
        document.getElementById("wordCounter").innerText = count;

        const bandEl = document.getElementById("estimatedBand");
        if (count < 100) {
            bandEl.innerText = "Too short (Band < 5.0)";
            bandEl.className = "metric-value text-danger";
        } else if (count < 200) {
            bandEl.innerText = "Developing (Band 5.0-5.5)";
            bandEl.className = "metric-value text-warning";
        } else if (count < 250) {
            bandEl.innerText = "Almost there (Band 6.0)";
            bandEl.className = "metric-value text-info";
        } else {
            bandEl.innerText = "Word target met (Band 6.5-9.0*)";
            bandEl.className = "metric-value text-success";
        }

        updateConnectorsUsageChecklist(text);
    });

    document.getElementById("startTimerBtn").onclick = toggleTimer;
    document.getElementById("resetTimerBtn").onclick = resetTimer;
    renderEssayBlueprint('opinion');
}

function renderPhrasesChecklist() {
    const listContainer = document.getElementById("sandboxPhrasesChecklist");
    if (!listContainer) return;
    listContainer.innerHTML = "";

    const categories = ["adding", "example", "contrast", "reason", "result", "opinion", "conclusion"];
    
    categories.forEach(cat => {
        const catHeader = document.createElement("div");
        catHeader.className = "fw-bold text-uppercase small text-secondary mt-2 mb-1 border-bottom pb-1";
        catHeader.innerText = capitalize(cat);
        listContainer.appendChild(catHeader);

        const groupContainer = document.createElement("div");
        groupContainer.className = "d-flex flex-wrap";

        linkingPhrases.filter(p => p.category === cat).forEach(p => {
            const span = document.createElement("span");
            span.id = `checklist-word-${p.word.replace(/\s+/g, '-').replace(/,/g, '')}`;
            span.className = "phrase-pill";
            span.innerText = p.word;
            span.setAttribute("data-bs-toggle", "tooltip");
            span.setAttribute("title", p.desc);
            
            span.onclick = () => {
                const textarea = document.getElementById("sandboxTextarea");
                const pos = textarea.selectionStart;
                const text = textarea.value;
                const textBefore = text.substring(0, pos);
                const textAfter = text.substring(pos, text.length);
                
                const insertWord = (pos === 0 || textBefore.endsWith(" ")) ? `${p.word}, ` : ` ${p.word}, `;
                textarea.value = textBefore + insertWord + textAfter;
                textarea.focus();
                textarea.dispatchEvent(new Event('input'));
            };
            groupContainer.appendChild(span);
        });
        listContainer.appendChild(groupContainer);
    });
}

function updateConnectorsUsageChecklist(text) {
    const lowerText = text.toLowerCase();
    let usedCount = 0;

    linkingPhrases.forEach(p => {
        const regexStr = "\\b" + p.word.toLowerCase().replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + "\\b";
        const regex = new RegExp(regexStr);
        const hasWord = regex.test(lowerText);

        const pill = document.getElementById(`checklist-word-${p.word.replace(/\s+/g, '-').replace(/,/g, '')}`);
        if (pill) {
            if (hasWord) {
                pill.classList.add("used");
                usedCount++;
            } else {
                pill.classList.remove("used");
            }
        }
    });

    document.getElementById("usedConnectorsCounter").innerText = usedCount;
}

function toggleTimer() {
    const btn = document.getElementById("startTimerBtn");
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.innerHTML = `<i class="bi bi-play-fill"></i> Start Timer`;
        btn.classList.replace("btn-warning", "btn-info");
    } else {
        btn.innerHTML = `<i class="bi bi-pause-fill"></i> Pause Timer`;
        btn.classList.replace("btn-info", "btn-warning");
        timerInterval = setInterval(() => {
            if (timerSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                alert("Time is up! Stop writing.");
                return;
            }
            timerSeconds--;
            updateTimerDisplay();
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 2400; // 40 mins
    updateTimerDisplay();
    const btn = document.getElementById("startTimerBtn");
    if (btn) {
        btn.innerHTML = `<i class="bi bi-play-fill"></i> Start Timer`;
        btn.className = "btn btn-info btn-sm px-3";
    }
}

function updateTimerDisplay() {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    const formatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    const display = document.getElementById("timerDisplay");
    if (display) {
        display.innerText = formatted;
        if (timerSeconds < 300) {
            display.classList.add("text-danger");
        } else {
            display.classList.remove("text-danger");
        }
    }
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
