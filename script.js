
// ------------------------------
// 1. DISPLAY TODAY'S DATE
// ------------------------------

const dateElement = document.getElementById("date");

function updateDate() {

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(
        undefined,
        {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );

}

updateDate();


// ------------------------------
// 2. DAILY CHANGING MESSAGES
// ------------------------------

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
    Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ) / 86400000
);

const messageIndex = dayNumber % dailyMessages.length;

document.getElementById("dailyMessage").textContent =
    dailyMessages[messageIndex];


// ------------------------------
// 3. LIGHT AND DARK THEMES
// ------------------------------

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    themeButton.textContent =
        document.body.classList.contains("dark")
        ? "Light theme"
        : "Dark theme";

});


// ------------------------------
// 4. INTERNET SEARCH
// ------------------------------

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


// ------------------------------
// 5. TALK SECTION
// ------------------------------

const homeView = document.getElementById("homeView");
const talkView = document.getElementById("talkView");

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


// Emotion categories and responses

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


// Reset Talk page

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


// Homepage shortcuts

document.querySelectorAll(".shortcut").forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        if (page === "Talk") {

            homeView.classList.add("hidden");
            talkView.classList.remove("hidden");

            resetTalkFlow();

        } else {

            alert(page + " is coming soon!");

        }

    });

});


// Step 1 -> Step 2: Pick main emotion

document.querySelectorAll("#step1Feelings .feeling-btn").forEach(btn => {

    btn.addEventListener("click", function() {

        currentCategory = this.dataset.feeling;

        const emotionInfo = feelingsData[currentCategory];

        if (!emotionInfo) return;

        stickMainFeelingBtn.textContent =
            `Stick with ${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}`;

        subFeelingGrid.innerHTML = "";

        emotionInfo.subs.forEach(sub => {

            const subBtn = document.createElement("button");

            subBtn.className = "feeling-btn";
            subBtn.textContent = sub;

            // Step 2 -> Step 3

            subBtn.addEventListener("click", () => {

                currentSubFeeling = sub;

                ventPrompt.textContent =
                    `Why do you feel ${sub.toLowerCase()}?`;

                step2.classList.add("hidden");
                step3.classList.remove("hidden");

            });

            subFeelingGrid.appendChild(subBtn);

        });

        step1.classList.add("hidden");
        step2.classList.remove("hidden");

    });

});


// Stick with main feeling

stickMainFeelingBtn.addEventListener("click", () => {
    currentSubFeeling = currentCategory;

    ventPrompt.textContent =
        `Why do you feel ${currentCategory.toLowerCase()}?`;

    step2.classList.add("hidden");
    step3.classList.remove("hidden");
});


// ------------------------------
// 6. SEND VENT & DISPLAY RESPONSE
// ------------------------------

sendVentBtn.addEventListener("click", () => {

    const ventText = ventInput.value.trim();

    if (ventText === "") {

        alert("Write something first!");
        return;

    }

    const emotionInfo = feelingsData[currentCategory];

    comfortReply.textContent = emotionInfo.reply;

    step3.classList.add("hidden");
    step4.classList.remove("hidden");

});


// ------------------------------
// 7. RESET TALK SECTION
// ------------------------------

resetTalkBtn.addEventListener("click", () => {

    resetTalkFlow();

});


// ------------------------------
// 8. BACK TO HOMEPAGE
// ------------------------------

backHomeBtn.addEventListener("click", () => {

    talkView.classList.add("hidden");
    homeView.classList.remove("hidden");

    resetTalkFlow();

});