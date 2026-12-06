
// =====================================
// 1. DATE
// =====================================

const dateElement = document.getElementById("date");

function updateDate() {
    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

updateDate();


// =====================================
// 2. DAILY MESSAGES
// =====================================

const dailyMessages = [
    "Nobody cares what you did yesterday. What are you doing today?",
    "Know your friends from your enemies, and your enemies from your friends.",
    "You miss 100% of the shots you don't take.",
    "Champions don't make excuses—they make adjustments.",
    "Don't add to the population. Don't subtract from the population. Stay out of the hospital, the newspaper, and jail—and if you do end up in jail, establish dominance quickly.",
    "It's not about how hard you get hit; it's about how fast you get back up.",
    "Control what you can control: your effort, your attitude, and your focus.",
    "Outwork everyone in the room, even when nobody is watching.",
    "Bad days happen. Shake it off and attack the next play.",
    "I can hear your thoughts so loud. I can hear the crowd so loud.",
    "Remember to take your meds.",
    "Never say later because later becomes never.",
    "You should call me on my cell-phone... nahh im js kidding",
    "Just because something comes to an end eventually doesn't mean it has to come to an end now.",
    "The line between an idiot and a genius is success.",
    "You're so smart w money man you're so cool",
    "Yo remember if your friend is pissing u off you could always be like YNW Melly im js saying",
    "“By putting people into archetypes and forcing them to stay in it, are you keeping structure in your life or simply being a bitch?” my friend wrote that one",
    "Remember, there's a whole lotta fish in the sea, and you can fish.",
    "I never got to tell you Happy Birthday...so Happy late Birthday Connor.",
    "730 PSAT",
    "You're so pretty, like I'm not even joking. I honestly think you're one of the most attractive people I've ever seen. And I've seen a lot of people.",
    "https://www.tiktok.com/@scissorluv067/video/7701435035034979598",
    "https://www.tiktok.com/@landoclub2.0/video/7689228630232206599",
    "https://www.tiktok.com/@ogkushkilla/video/7689472674011319554",
    "https://www.tiktok.com/@sandys_bait__tackle/video/7653827336172735775",
    "https://www.tiktok.com/@sandys_bait__tackle/video/7694743060453788958",
    "https://www.tiktok.com/@forshitsandgiggs41/video/7679922516768394509",
    "https://www.tiktok.com/@skikage/video/7687074403686829326",
    "https://www.instagram.com/p/DfBGtMcG129/?img_index=6, slide 5, 6",
    "https://www.instagram.com/p/DV3DP9vk2Oi/",
    "https://www.instagram.com/p/DUYl35FDSqQ/",
    "https://www.instagram.com/p/DUhPiNTkW9z/?img_index=17, yikes man better do smth abt that",
    "https://www.instagram.com/p/DTJYWAFAfpf/, always remember that, white boy",
    "https://www.instagram.com/p/DQU5atcEnpP/, the first person kinda looks like u innit",
    "https://www.instagram.com/p/DMa4BVjxLSH/",
    "https://www.instagram.com/p/DdMRHp1lsrn/?img_index=14, why you look so disgusted goddamn"
];

const today = new Date();

const dayNumber = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000
);

const messageIndex = dayNumber % dailyMessages.length;

document.getElementById("dailyMessage").textContent =
    dailyMessages[messageIndex];


// =====================================
// 3. LIGHT AND DARK THEMES
// =====================================

const themeButton = document.getElementById("themeButton");
const themeLabel = document.getElementById("themeLabel");
const themeIcon = themeButton.querySelector(".theme-icon");

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");

    themeLabel.textContent = isDark ? "Light theme" : "Dark theme";
    themeIcon.textContent = isDark ? "☀" : "☾";
}

updateThemeButton();

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    updateThemeButton();
});


// =====================================
// 4. INTERNET SEARCH
// =====================================

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const query = document.getElementById("searchInput").value.trim();

    if (query !== "") {
        window.open(
            "https://www.google.com/search?q=" + encodeURIComponent(query),
            "_blank"
        );

        document.getElementById("searchInput").value = "";
    }
});


// =====================================
// 5. PAGE ELEMENTS
// =====================================

const homeView = document.getElementById("homeView");
const talkView = document.getElementById("talkView");
const interestsView = document.getElementById("interestsView");
const topicView = document.getElementById("topicView");


// =====================================
// 6. TALK SECTION
// =====================================

const step1 = document.getElementById("step1Feelings");
const step2 = document.getElementById("step2SubFeelings");
const step3 = document.getElementById("step3Vent");
const step4 = document.getElementById("step4Response");

const subFeelingGrid = document.getElementById("subFeelingGrid");
const ventPrompt = document.getElementById("ventPrompt");
const ventInput = document.getElementById("ventInput");
const comfortReply = document.getElementById("comfortReply");

const stickMainFeelingBtn = document.getElementById("stickMainFeelingBtn");
const sendVentBtn = document.getElementById("sendVentBtn");
const resetTalkBtn = document.getElementById("resetTalkBtn");
const backHomeBtn = document.getElementById("backHomeBtn");

const feelingsData = {
    happy: {
        subs: ["Optimistic", "Confident", "Strong", "Joyful", "Loving", "Grateful", "Peaceful", "Other"],
        reply: "I'm glad you're feeling positive."
    },
    surprised: {
        subs: ["Confused", "Amazed", "Excited", "Startled", "Awestruck", "Other"],
        reply: "Yikes."
    },
    sad: {
        subs: ["Lonely", "Vulnerable", "Despair", "Guilty", "Depressed", "Hurt", "Grief", "Other"],
        reply: "It's going to be okay."
    },
    disgust: {
        subs: ["Disapproval", "Dislike", "Judgmental", "Repelled", "Awful", "Other"],
        reply: "Understandable."
    },
    angry: {
        subs: ["Frustrated", "Mad", "Aggressive", "Critical", "Provoked", "Overwhelmed", "Other"],
        reply: "Take a moment. You don't have to react to everything immediately."
    },
    fear: {
        subs: ["Scared", "Anxious", "Nervous", "Worried", "Insecure", "Inadequate", "Other"],
        reply: "Think of fear as something you can learn to work through."
    },
    trust: {
        subs: ["Accepted", "Respected", "Valued", "Secure", "Connected", "Other"],
        reply: "Yay!"
    },
    anticipation: {
        subs: ["Interested", "Eager", "Motivated", "Curious", "Optimistic", "Other"],
        reply: "That's cool man."
    }
};

let currentCategory = "sad";
let currentSubFeeling = "";

function resetTalkFlow() {
    step1.classList.remove("hidden");
    step2.classList.add("hidden");
    step3.classList.add("hidden");
    step4.classList.add("hidden");

    ventInput.value = "";
    comfortReply.textContent = "";

    currentCategory = "sad";
    currentSubFeeling = "";
}

document.querySelectorAll("#step1Feelings .feeling-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        currentCategory = this.dataset.feeling;

        const emotionInfo = feelingsData[currentCategory];
        if (!emotionInfo) return;

        stickMainFeelingBtn.textContent =
            "Stick with " +
            currentCategory.charAt(0).toUpperCase() +
            currentCategory.slice(1);

        subFeelingGrid.innerHTML = "";

        emotionInfo.subs.forEach(sub => {
            const subBtn = document.createElement("button");

            subBtn.className = "feeling-btn";
            subBtn.textContent = sub;

            subBtn.addEventListener("click", function() {
                currentSubFeeling = sub;

                ventPrompt.textContent =
                    "Why do you feel " + sub.toLowerCase() + "?";

                step2.classList.add("hidden");
                step3.classList.remove("hidden");
            });

            subFeelingGrid.appendChild(subBtn);
        });

        step1.classList.add("hidden");
        step2.classList.remove("hidden");
    });
});

stickMainFeelingBtn.addEventListener("click", function() {
    currentSubFeeling = currentCategory;

    ventPrompt.textContent =
        "Why do you feel " + currentCategory.toLowerCase() + "?";

    step2.classList.add("hidden");
    step3.classList.remove("hidden");
});

sendVentBtn.addEventListener("click", function() {
    const ventText = ventInput.value.trim();

    if (ventText === "") {
        alert("Write something first!");
        return;
    }

    comfortReply.textContent = feelingsData[currentCategory].reply;

    step3.classList.add("hidden");
    step4.classList.remove("hidden");
});

resetTalkBtn.addEventListener("click", resetTalkFlow);

backHomeBtn.addEventListener("click", function() {
    talkView.classList.add("hidden");
    homeView.classList.remove("hidden");
    resetTalkFlow();
});


// =====================================
// 7. TOPICS / INTERESTS SYSTEM
// =====================================

const hobbyList = document.getElementById("hobbyList");
const hobbyInput = document.getElementById("hobbyInput");
const addHobbyBtn = document.getElementById("addHobbyBtn");

const backFromInterestsBtn = document.getElementById("backFromInterestsBtn");
const backFromTopicBtn = document.getElementById("backFromTopicBtn");

const topicTitle = document.getElementById("topicTitle");
const topicDate = document.getElementById("topicDate");
const topicLayoutSelect = document.getElementById("topicLayoutSelect");
const topicEditor = document.getElementById("topicEditor");
const saveTopicBtn = document.getElementById("saveTopicBtn");
const topicEntries = document.getElementById("topicEntries");


// Load saved topics, including older hobbies if present.

let topics = [];

try {
    const savedTopics = JSON.parse(localStorage.getItem("cwgTopics"));

    if (Array.isArray(savedTopics)) {
        topics = savedTopics;
    } else {
        const oldHobbies = JSON.parse(localStorage.getItem("cwgHobbies")) || [];

        topics = oldHobbies.map(function(hobby, index) {
            return {
                id: "old-" + index,
                name: hobby,
                layout: "notes",
                entries: []
            };
        });
    }
} catch (error) {
    topics = [];
}

let activeTopicId = null;

function saveTopics() {
    localStorage.setItem("cwgTopics", JSON.stringify(topics));
}


// =====================================
// 8. TRASH CAN ICON
// =====================================

function createTrashButton(label) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "delete-hobby-btn";
    button.setAttribute("aria-label", label);

    button.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M5 7l1 14h12l1-14"></path>
            <path d="M9 7V4h6v3"></path>
        </svg>
    `;

    return button;
}


// =====================================
// 9. DISPLAY TOPIC BUTTONS
// =====================================

function displayHobbies() {
    hobbyList.innerHTML = "";

    topics.forEach(function(topic) {
        const hobbyItem = document.createElement("div");
        hobbyItem.className = "hobby-item";

        const openButton = document.createElement("button");
        openButton.className = "topic-open-btn";
        openButton.type = "button";
        openButton.textContent = topic.name;

        openButton.addEventListener("click", function() {
            openTopic(topic.id);
        });

        const deleteButton = createTrashButton("Delete " + topic.name);

        deleteButton.addEventListener("click", function() {
            askToDeleteTopic(topic.id);
        });

        hobbyItem.appendChild(openButton);
        hobbyItem.appendChild(deleteButton);

        hobbyList.appendChild(hobbyItem);
    });
}


// =====================================
// 10. ADD A NEW TOPIC
// =====================================

function addHobby() {
    const newHobby = hobbyInput.value.trim();

    if (newHobby === "") return;

    const alreadyExists = topics.some(function(topic) {
        return topic.name.toLowerCase() === newHobby.toLowerCase();
    });

    if (alreadyExists) {
        alert("You've already added that topic!");
        return;
    }

    topics.push({
        id: Date.now().toString(),
        name: newHobby,
        layout: "notes",
        entries: []
    });

    saveTopics();
    displayHobbies();

    hobbyInput.value = "";
}

addHobbyBtn.addEventListener("click", addHobby);

hobbyInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addHobby();
    }
});


// =====================================
// 11. OPEN AN INDIVIDUAL TOPIC
// =====================================

function openTopic(topicId) {
    activeTopicId = topicId;

    const topic = topics.find(function(item) {
        return item.id === topicId;
    });

    if (!topic) return;

    if (!Array.isArray(topic.entries)) {
        topic.entries = [];
    }

    topicTitle.textContent = topic.name;

    topicDate.textContent = new Date().toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    topicLayoutSelect.value = topic.layout || "notes";

    interestsView.classList.add("hidden");
    topicView.classList.remove("hidden");

    renderTopicEditor();
    displayTopicEntries();
}


// =====================================
// 12. EDITOR ROWS
// =====================================

function addTopicEditorRow(type) {
    const row = document.createElement("div");
    row.className = "topic-list-row";

    if (type === "checklist") {
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "topic-check-input";

        row.appendChild(checkbox);
    }

    const input = document.createElement("input");

    input.type = "text";
    input.className = "topic-list-input";

    input.placeholder = type === "checklist"
        ? "Add something to your checklist..."
        : "Write a bullet point...";

    row.appendChild(input);

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "remove-topic-row";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", "Remove item");

    removeButton.addEventListener("click", function() {
        row.remove();
    });

    row.appendChild(removeButton);

    topicEditor.insertBefore(
        row,
        topicEditor.querySelector(".add-topic-row")
    );
}


// =====================================
// 13. DISPLAY THE SELECTED EDITOR
// =====================================

function renderTopicEditor() {
    topicEditor.innerHTML = "";

    const layout = topicLayoutSelect.value;

    if (layout === "notes") {
        const textarea = document.createElement("textarea");

        textarea.className = "topic-notes-input";
        textarea.id = "topicNotesInput";
        textarea.placeholder = "Write anything you want to remember...";

        topicEditor.appendChild(textarea);
    }

    else if (layout === "bullets") {
        const addButton = document.createElement("button");

        addButton.type = "button";
        addButton.className = "add-topic-row";
        addButton.textContent = "+ Add bullet point";

        addButton.addEventListener("click", function() {
            addTopicEditorRow("bullets");
        });

        topicEditor.appendChild(addButton);
        addTopicEditorRow("bullets");
    }

    else if (layout === "checklist") {
        const addButton = document.createElement("button");

        addButton.type = "button";
        addButton.className = "add-topic-row";
        addButton.textContent = "+ Add checklist item";

        addButton.addEventListener("click", function() {
            addTopicEditorRow("checklist");
        });

        topicEditor.appendChild(addButton);
        addTopicEditorRow("checklist");
    }
}


// Change the selected format.

topicLayoutSelect.addEventListener("change", function() {
    const topic = topics.find(function(item) {
        return item.id === activeTopicId;
    });

    if (!topic) return;

    topic.layout = topicLayoutSelect.value;

    saveTopics();
    renderTopicEditor();
});


// =====================================
// 14. SAVE TOPIC ENTRY
// =====================================

saveTopicBtn.addEventListener("click", function() {
    const topic = topics.find(function(item) {
        return item.id === activeTopicId;
    });

    if (!topic) return;

    const layout = topicLayoutSelect.value;
    let content;

    if (layout === "notes") {
        const notesInput = document.getElementById("topicNotesInput");

        content = notesInput.value.trim();

        if (content === "") {
            alert("Write something before saving!");
            return;
        }
    }

    else if (layout === "bullets") {
        content = Array.from(
            topicEditor.querySelectorAll(".topic-list-input")
        )
        .map(function(input) {
            return input.value.trim();
        })
        .filter(function(item) {
            return item !== "";
        });

        if (content.length === 0) {
            alert("Add at least one bullet point!");
            return;
        }
    }

    else if (layout === "checklist") {
        content = Array.from(
            topicEditor.querySelectorAll(".topic-list-row")
        )
        .map(function(row) {
            return {
                text: row.querySelector(".topic-list-input").value.trim(),
                checked: row.querySelector(".topic-check-input").checked
            };
        })
        .filter(function(item) {
            return item.text !== "";
        });

        if (content.length === 0) {
            alert("Add at least one checklist item!");
            return;
        }
    }

    topic.entries.unshift({
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric"
        }),
        layout: layout,
        content: content
    });

    saveTopics();

    renderTopicEditor();
    displayTopicEntries();
});


// =====================================
// 15. DISPLAY SAVED ENTRIES
// =====================================

function displayTopicEntries() {
    topicEntries.innerHTML = "";

    const topic = topics.find(function(item) {
        return item.id === activeTopicId;
    });

    if (!topic) return;

    if (!topic.entries || topic.entries.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-entries";
        emptyMessage.textContent = "Nothing saved here yet.";

        topicEntries.appendChild(emptyMessage);
        return;
    }

    topic.entries.forEach(function(entry) {
        const card = document.createElement("div");
        card.className = "saved-topic-entry";

        const top = document.createElement("div");
        top.className = "saved-entry-top";

        const date = document.createElement("span");
        date.className = "saved-entry-date";
        date.textContent = entry.date;

        const deleteButton = createTrashButton("Delete saved entry");

        deleteButton.addEventListener("click", function() {
            askToDeleteEntry(topic.id, entry.id);
        });

        top.appendChild(date);
        top.appendChild(deleteButton);
        card.appendChild(top);

        if (entry.layout === "notes") {
            const text = document.createElement("p");

            text.className = "saved-entry-content";
            text.textContent = entry.content;

            card.appendChild(text);
        }

        else if (entry.layout === "bullets") {
            const list = document.createElement("ul");

            list.className = "saved-entry-list";

            entry.content.forEach(function(item) {
                const li = document.createElement("li");

                li.textContent = item;
                list.appendChild(li);
            });

            card.appendChild(list);
        }

        else if (entry.layout === "checklist") {
            const list = document.createElement("ul");

            list.className = "saved-entry-check";

            entry.content.forEach(function(item) {
                const li = document.createElement("li");

                li.textContent =
                    (item.checked ? "☑ " : "☐ ") + item.text;

                list.appendChild(li);
            });

            card.appendChild(list);
        }

        topicEntries.appendChild(card);
    });
}


// =====================================
// 16. DELETE CONFIRMATION
// =====================================

const deleteConfirm = document.getElementById("deleteConfirm");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

let pendingDelete = null;

function askToDeleteTopic(topicId) {
    pendingDelete = {
        type: "topic",
        topicId: topicId
    };

    deleteConfirm.classList.remove("hidden");
}

function askToDeleteEntry(topicId, entryId) {
    pendingDelete = {
        type: "entry",
        topicId: topicId,
        entryId: entryId
    };

    deleteConfirm.classList.remove("hidden");
}

cancelDeleteBtn.addEventListener("click", function() {
    pendingDelete = null;
    deleteConfirm.classList.add("hidden");
});

confirmDeleteBtn.addEventListener("click", function() {
    if (!pendingDelete) return;

    if (pendingDelete.type === "topic") {
        topics = topics.filter(function(topic) {
            return topic.id !== pendingDelete.topicId;
        });

        saveTopics();
        displayHobbies();
    }

    else if (pendingDelete.type === "entry") {
        const topic = topics.find(function(item) {
            return item.id === pendingDelete.topicId;
        });

        if (topic) {
            topic.entries = topic.entries.filter(function(entry) {
                return entry.id !== pendingDelete.entryId;
            });

            saveTopics();
            displayTopicEntries();
        }
    }

    pendingDelete = null;
    deleteConfirm.classList.add("hidden");
});


// =====================================
// 17. NAVIGATION
// =====================================

document.querySelectorAll(".shortcut").forEach(button => {
    button.addEventListener("click", function() {
        const page = this.dataset.page;

        if (page === "Talk") {
            homeView.classList.add("hidden");
            talkView.classList.remove("hidden");

            resetTalkFlow();
        }

        else if (page === "Interests") {
            homeView.classList.add("hidden");
            interestsView.classList.remove("hidden");

            displayHobbies();
        }

        else {
            alert(page + " is coming soon!");
        }
    });
});

backFromInterestsBtn.addEventListener("click", function() {
    interestsView.classList.add("hidden");
    homeView.classList.remove("hidden");
});

backFromTopicBtn.addEventListener("click", function() {
    topicView.classList.add("hidden");
    interestsView.classList.remove("hidden");

    displayHobbies();
});


// =====================================
// 18. CLICK RIPPLE EFFECT
// =====================================

document.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const ripple = document.createElement("span");
    ripple.classList.add("ripple");

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = size + "px";
    ripple.style.height = size + "px";

    ripple.style.left =
        (event.clientX - rect.left - size / 2) + "px";

    ripple.style.top =
        (event.clientY - rect.top - size / 2) + "px";

    button.appendChild(ripple);

    ripple.addEventListener("animationend", function() {
        ripple.remove();
    });
});


// =====================================
// 19. INITIALIZE
// =====================================

displayHobbies();


// =====================================
// 20. PROFILE SETUP AND RECOVERY
// =====================================

// Your Supabase project URL.
const SUPABASE_URL = "https://hmklewbuoqypmxjhctbc.supabase.co";

// IMPORTANT:
// Replace this placeholder with your Supabase PUBLIC publishable key.
// It begins with sb_publishable_.
// NEVER put your service_role or secret key here.

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pzolikJ8LNeT3rjIF2OZ0g_FmKbvdy7";

const FUNCTION_URL =
    SUPABASE_URL + "/functions/v1/create-profile";

const SESSION_STORAGE_KEY = "cwgSessionToken";
const PROFILE_STORAGE_KEY = "cwgProfile";

const authView = document.getElementById("authView");

const setupPanel = document.getElementById("setupPanel");
const restorePanel = document.getElementById("restorePanel");
const recoveryPanel = document.getElementById("recoveryPanel");

const signupForm = document.getElementById("signupForm");
const restoreForm = document.getElementById("restoreForm");

const signupError = document.getElementById("signupError");
const restoreError = document.getElementById("restoreError");

const signupButton = document.getElementById("signupButton");
const restoreButton = document.getElementById("restoreButton");

const recoveryCodeDisplay =
    document.getElementById("recoveryCodeDisplay");

let newlyCreatedRecoveryCode = null;


// -------------------------------------
// CALL THE SUPABASE EDGE FUNCTION
// -------------------------------------

async function callProfileFunction(action, data, sessionToken = null) {

    const headers = {
        "Content-Type": "application/json",
        "apikey": SUPABASE_PUBLISHABLE_KEY,
        "Authorization": "Bearer " +
            (sessionToken || SUPABASE_PUBLISHABLE_KEY)
    };

    const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
            action: action,
            ...data
        })
    });

    let result;

    try {
        result = await response.json();
    } catch (error) {
        throw new Error("The server returned an unreadable response.");
    }

    if (!response.ok) {
        throw new Error(
            result.error || "Something went wrong. Please try again."
        );
    }

    return result;
}


// -------------------------------------
// SHOW THE CORRECT AUTH PANEL
// -------------------------------------

function showAuthPanel(panel) {

    setupPanel.classList.add("hidden");
    restorePanel.classList.add("hidden");
    recoveryPanel.classList.add("hidden");

    panel.classList.remove("hidden");
}

document.getElementById("showRestoreBtn").addEventListener("click", function() {
    restoreError.textContent = "";
    showAuthPanel(restorePanel);
});

document.getElementById("showSetupBtn").addEventListener("click", function() {
    signupError.textContent = "";
    showAuthPanel(setupPanel);
});


// -------------------------------------
// ENTER THE WEBSITE
// -------------------------------------

function enterWebsite(profile) {

    if (profile && profile.display_name) {
        document.getElementById("username").textContent =
            profile.display_name;
    }

    authView.classList.add("hidden");
    document.body.classList.remove("auth-locked");

    homeView.classList.remove("hidden");
}


// -------------------------------------
// CREATE A PROFILE
// -------------------------------------

signupForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    signupError.textContent = "";

    if (
        SUPABASE_PUBLISHABLE_KEY ===
        "PASTE_YOUR_PUBLIC_PUBLISHABLE_KEY_HERE"
    ) {
        signupError.textContent =
            "The website still needs its Supabase publishable key.";
        return;
    }

    const displayName =
        document.getElementById("signupDisplayName").value.trim();

    const username =
        document.getElementById("signupUsername").value.trim().toLowerCase();

    const inviteCode =
        document.getElementById("signupInviteCode").value.trim();

    if (!/^[a-z0-9_]{3,24}$/.test(username)) {
        signupError.textContent =
            "Username must be 3–24 characters using letters, numbers, or underscores.";
        return;
    }

    signupButton.disabled = true;
    signupButton.textContent = "Creating profile...";

    try {

        const result = await callProfileFunction("create", {
            displayName: displayName,
            username: username,
            inviteCode: inviteCode
        });

        if (!result.profile || !result.sessionToken || !result.recoveryCode) {
            throw new Error("The server response was missing profile information.");
        }

        localStorage.setItem(
            SESSION_STORAGE_KEY,
            result.sessionToken
        );

        localStorage.setItem(
            PROFILE_STORAGE_KEY,
            JSON.stringify(result.profile)
        );

        newlyCreatedRecoveryCode = result.recoveryCode;

        recoveryCodeDisplay.textContent = result.recoveryCode;

        showAuthPanel(recoveryPanel);

    } catch (error) {

        signupError.textContent = error.message;

    } finally {

        signupButton.disabled = false;
        signupButton.textContent = "Create profile";
    }
});


// -------------------------------------
// COPY RECOVERY CODE
// -------------------------------------

document.getElementById("copyRecoveryBtn").addEventListener("click", async function() {

    if (!newlyCreatedRecoveryCode) return;

    try {

        await navigator.clipboard.writeText(newlyCreatedRecoveryCode);

        this.textContent = "Copied!";

    } catch (error) {

        this.textContent = "Copy unavailable — select the code manually.";
    }
});


// -------------------------------------
// FINISH PROFILE SETUP
// -------------------------------------

document.getElementById("finishSetupBtn").addEventListener("click", function() {

    let profile = null;

    try {
        profile = JSON.parse(
            localStorage.getItem(PROFILE_STORAGE_KEY)
        );
    } catch (error) {
        profile = null;
    }

    newlyCreatedRecoveryCode = null;

    enterWebsite(profile);
});


// -------------------------------------
// RESTORE AN EXISTING PROFILE
// -------------------------------------

restoreForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    restoreError.textContent = "";

    if (
        SUPABASE_PUBLISHABLE_KEY ===
        "PASTE_YOUR_PUBLIC_PUBLISHABLE_KEY_HERE"
    ) {
        restoreError.textContent =
            "The website still needs its Supabase publishable key.";
        return;
    }

    const recoveryCode =
        document.getElementById("recoveryCodeInput").value.trim();

    restoreButton.disabled = true;
    restoreButton.textContent = "Restoring...";

    try {

        const result = await callProfileFunction("restore", {
            recoveryCode: recoveryCode
        });

        if (!result.profile || !result.sessionToken) {
            throw new Error("The server response was missing profile information.");
        }

        localStorage.setItem(
            SESSION_STORAGE_KEY,
            result.sessionToken
        );

        localStorage.setItem(
            PROFILE_STORAGE_KEY,
            JSON.stringify(result.profile)
        );

        enterWebsite(result.profile);

    } catch (error) {

        restoreError.textContent = error.message;

    } finally {

        restoreButton.disabled = false;
        restoreButton.textContent = "Restore profile";
    }
});


// -------------------------------------
// CHECK FOR AN EXISTING SESSION
// -------------------------------------

async function initializeProfileAccess() {

    const savedSession =
        localStorage.getItem(SESSION_STORAGE_KEY);

    if (!savedSession) {
        showAuthPanel(setupPanel);
        return;
    }

    try {

        const result = await callProfileFunction(
            "messages",
            {},
            savedSession
        );

        let profile = null;

        try {
            profile = JSON.parse(
                localStorage.getItem(PROFILE_STORAGE_KEY)
            );
        } catch (error) {
            profile = null;
        }

        if (!profile && Array.isArray(result.profiles)) {
            profile = result.profiles[0] || null;
        }

        enterWebsite(profile);

    } catch (error) {

        localStorage.removeItem(SESSION_STORAGE_KEY);
        localStorage.removeItem(PROFILE_STORAGE_KEY);

        showAuthPanel(setupPanel);
    }
}


// Start the profile check.

initializeProfileAccess();
