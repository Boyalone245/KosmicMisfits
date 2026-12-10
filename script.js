const menuPanel = document.getElementById("menuPanel");
const menuButton = document.getElementById("bars");

const mintButton = document.getElementById("mintButton");
const mintPanel = document.getElementById("mintPanel");
const icon ={
    menuicon: menuButton,
    minticon: mintButton
};
const panels = {
    menu: menuPanel,
    mint: mintPanel
};
function closePanel(panel) {
    if (panel) {
        panel.classList.remove("active");
    }
}

function deactivateButton(button) {
    if (button) {
        button.classList.remove("active");
    }
}

function closeAllPanels() {
    Object.values(panels).forEach(closePanel);
    Object.values(icon).forEach(deactivateButton);
}

function openPanel(panel, button) {
    closeAllPanels();

    if (panel) {
        panel.classList.add("active");
    }

    if (button) {
        button.classList.add("active");
    }
}

function togglePanel(panel, button) {
    if (!panel) return;

    const shouldOpen = !panel.classList.contains("active");

    closeAllPanels();

    if (shouldOpen) {
        openPanel(panel, button);
    }
}

function toggleMenu() {
    togglePanel(menuPanel, menuButton);
}

function toggleMint() {
    togglePanel(mintPanel, mintButton);
}
function aboutsection() {
    const loreSection = document.getElementById("lore");

    if (loreSection) {
        loreSection.scrollIntoView({
            behavior: "smooth"
        });
    }

    closeAllPanels();
}

function infoDisplay() {
    aboutsection();
}

document.addEventListener("click", (event) => {
    const clickedInsideMenu =
        menuPanel && menuPanel.contains(event.target);

    const clickedMenuButton =
        menuButton && menuButton.contains(event.target);

    const clickedInsideMint =
        mintPanel && mintPanel.contains(event.target);

    const clickedMintButton =
        mintButton && mintButton.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedMenuButton &&
        !clickedInsideMint &&
        !clickedMintButton
    ) {
        closeAllPanels();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAllPanels();
    }
});

const NFT_view_port = [
    document.getElementById("NFT_display1"),
    document.getElementById("NFT_display2"),
    document.getElementById("NFT_display3"),
    document.getElementById("NFT_display4"),
    document.getElementById("NFT_display5"),
    document.getElementById("NFT_display6"),
    document.getElementById("NFT_display7")
].filter(Boolean);

let NFT_viewPort_no = 0;

function loadBackgroundImage(element) {
    if (!element || element.dataset.bgLoaded === "true") return;

    const imagePath = element.dataset.bg;
    if (!imagePath) return;

    const image = new Image();
    image.decoding = "async";

    image.onload = () => {
        element.style.backgroundImage = `url("${imagePath}")`;
        element.dataset.bgLoaded = "true";
    };

    image.onerror = () => {
        console.warn("Unable to load background image:", imagePath);
    };

    image.src = imagePath;
}

function showNFT(index) {
    NFT_view_port.forEach((NFT, currentIndex) => {
        NFT.classList.toggle("active", currentIndex === index);
    });

    // Load the visible slide and the next one.
    loadBackgroundImage(NFT_view_port[index]);

    const nextIndex = (index + 1) % NFT_view_port.length;
    loadBackgroundImage(NFT_view_port[nextIndex]);
}

function NFT_shuffle() {
    if (NFT_view_port.length < 2) return;

    NFT_viewPort_no =
        (NFT_viewPort_no + 1) % NFT_view_port.length;

    showNFT(NFT_viewPort_no);
}

if (NFT_view_port.length > 0) {
    showNFT(0);

    if (NFT_view_port.length > 1) {
        setInterval(NFT_shuffle, 3000);
    }
}

// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".teamhighlight, .topCharacters, .loreInfo"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

} else {
    revealElements.forEach((element) => {
        element.classList.add("active");
    });
}

// LAZY-LOAD CSS BACKGROUND IMAGES

const lazyBackgroundElements = document.querySelectorAll(
    "[data-bg]:not(.NFT_display1):not(.NFT_display2):not(.NFT_display3):not(.NFT_display4):not(.NFT_display5):not(.NFT_display6):not(.NFT_display7)"
);

function activateBackground(element) {
    if (!element || element.dataset.bgLoaded === "true") return;

    const imagePath = element.dataset.bg;
    if (!imagePath) return;

    const image = new Image();
    image.decoding = "async";

    image.onload = () => {
        element.style.backgroundImage = `url("${imagePath}")`;
        element.dataset.bgLoaded = "true";
    };

    image.onerror = () => {
        console.warn("Unable to load background image:", imagePath);
    };

    image.src = imagePath;
}

if ("IntersectionObserver" in window) {
    const backgroundObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    activateBackground(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            rootMargin: "250px 0px",
            threshold: 0.01
        }
    );

    lazyBackgroundElements.forEach((element) => {
        backgroundObserver.observe(element);
    });

} else {
    lazyBackgroundElements.forEach(activateBackground);
}

// LAZY-LOAD GAME VIDEOS

const lazyVideos = document.querySelectorAll("video[data-lazy-video]");

function activateVideo(video) {
    if (!video || video.dataset.videoLoaded === "true") return;

    video.querySelectorAll("source[data-src]").forEach((source) => {
        source.src = source.dataset.src;
        source.removeAttribute("data-src");
    });

    video.load();
    video.dataset.videoLoaded = "true";

    const playPromise = video.play();

    if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
    }
}

if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const video = entry.target;

            if (entry.isIntersecting) {
                activateVideo(video);

            } else if (video.dataset.videoLoaded === "true") {
                video.pause();
            }
        });
    }, {
        rootMargin: "300px 0px",
        threshold: 0.01
    });

    lazyVideos.forEach((video) => {
        videoObserver.observe(video);
    });

} else {
    lazyVideos.forEach(activateVideo);
}

// PRELOADER

closeAllPanels();

document.body.classList.add("loading");

const preloader = document.getElementById("preloader");
const percentage = document.getElementById("loadPercentage");
const progress = document.getElementById("loaderProgress");

let loadingFinished = false;
let loaderProgressValue = 0;

function finishLoading() {
    if (loadingFinished) return;

    loadingFinished = true;

    if (!preloader || !percentage || !progress) {
        document.body.classList.remove("loading");
        return;
    }

    percentage.textContent = "100%";
    progress.style.width = "100%";

    setTimeout(() => {
        preloader.classList.add("hide");
        document.body.classList.remove("loading");
    }, 400);
}

const loaderInterval = setInterval(() => {
    if (loadingFinished) {
        clearInterval(loaderInterval);
        return;
    }

    loaderProgressValue = Math.min(
        loaderProgressValue + 4,
        90
    );

    if (percentage) {
        percentage.textContent = `${loaderProgressValue}%`;
    }

    if (progress) {
        progress.style.width = `${loaderProgressValue}%`;
    }
}, 100);

window.addEventListener("load", finishLoading, {
    once: true
});

if (document.readyState === "complete") {
    finishLoading();

} else {
    window.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
            if (document.readyState === "complete") {
                finishLoading();
            }
        }, 8000);
    }, {
        once: true
    });
}

// FIRST GAME LEADERBOARD

async function getLeaderboard() {
    const leaderboardContainer =
        document.getElementById("leaderboard");

    if (!leaderboardContainer) {
        console.error("Leaderboard container not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/leaderboard"
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const leaderboard = await response.json();

        const playerScores = new Map();

        leaderboard.records.forEach(record => {
            const player = record.data.handle;
            const score = Number(record.data.score);

            if (
                !playerScores.has(player) ||
                score > playerScores.get(player).score
            ) {
                playerScores.set(player, {
                    handle: player,
                    score: score
                });
            }
        });

        const topPlayers = [...playerScores.values()]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

        console.table(topPlayers);

        leaderboardContainer.innerHTML = topPlayers.map(
            (player, index) => `
                <div class="leaderboard-player">
                    <span class="player-rank">${index + 1}</span>
                    <span class="player-name">${player.handle}</span>
                    <span class="player-score">${player.score}</span>
                </div>
            `
        ).join("");

    } catch (error) {
        console.error("Unable to load leaderboard:", error);

        leaderboardContainer.innerHTML = `
            <p>Unable to load leaderboard.</p>
            <button onclick="getLeaderboard()" class="getLeaderboard">
                Reload
            </button>
        `;
    }
}

getLeaderboard();

// SECOND GAME: DRAGONDARSH LEADERBOARD

async function getLeaderboardDragondarsh() {
    const leaderboardContainer =
        document.getElementById("dragonLeaderboard");

    if (!leaderboardContainer) {
        console.error("Dragondarsh leaderboard container not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/leaderboard-2"
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const leaderboard = await response.json();

        console.log("Dragondarsh Leaderboard:", leaderboard);

        const playerScores = new Map();

        leaderboard.records.forEach(record => {
            const player = record.data.handle;
            const score = Number(record.data.score);

            if (
                !playerScores.has(player) ||
                score > playerScores.get(player).score
            ) {
                playerScores.set(player, {
                    handle: player,
                    score: score,
                    coins: record.data.coins,
                    distance: record.data.dist,
                    duration: record.data.dur
                });
            }
        });

        const topPlayers = [...playerScores.values()]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

        console.table(topPlayers);

        leaderboardContainer.innerHTML = topPlayers.map(
            (player, index) => `
                <div class="leaderboard-player">
                    <span class="player-rank">${index + 1}</span>
                    <span class="player-name">${player.handle}</span>
                    <span class="player-score">
                        ${player.score.toLocaleString()}
                    </span>
                </div>
            `
        ).join("");

    } catch (error) {
        console.error(
            "Unable to load Dragondarsh leaderboard:",
            error
        );

        leaderboardContainer.innerHTML = `
            <p>Unable to load Dragondarsh leaderboard.</p>
            <button onclick="getLeaderboardDragondarsh()"
                class="getLeaderboardDragondarsh">
                Reload
            </button>
        `;
    }
}

getLeaderboardDragondarsh();

// THIRD GAME: COSMIC STACK LEADERBOARD

async function getcosmickstackleaderboard() {
    const leaderboardContainer = document.getElementById(
        "cosmickStackLeaderboard"
    );

    if (!leaderboardContainer) {
        console.error("Cosmic Stack leaderboard container not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/leaderboard-3"
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const leaderboard = await response.json();

        console.log("Cosmic Stack Leaderboard:", leaderboard);

        const playerScores = new Map();

        leaderboard.records.forEach(record => {
            const player = record.data.handle;
            const score = Number(record.data.score);

            if (!player || !Number.isFinite(score)) return;

            const playerKey = player.trim().toLowerCase();

            if (
                !playerScores.has(playerKey) ||
                score > playerScores.get(playerKey).score
            ) {
                playerScores.set(playerKey, {
                    handle: player,
                    score: score,
                    duration: record.data.dur,
                    performance: record.data.perf
                });
            }
        });

        const topPlayers = [...playerScores.values()]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

        console.table(topPlayers);

        leaderboardContainer.innerHTML = topPlayers.map(
            (player, index) => `
                <div class="leaderboard-player">
                    <span class="player-rank">${index + 1}</span>
                    <span class="player-name">${player.handle}</span>
                    <span class="player-score">
                        ${player.score.toLocaleString()}
                    </span>
                </div>
            `
        ).join("");

    } catch (error) {
        console.error(
            "Unable to load Cosmic Stack leaderboard:",
            error
        );

        leaderboardContainer.innerHTML = `
            <p>Unable to load Cosmic Stack leaderboard.</p>
            <button onclick="getcosmickstackleaderboard()"
                class="getcosmickstackleaderboard">
                Reload
            </button>
        `;
    }
}

getcosmickstackleaderboard();

// FOURTH GAME: AVALANCHE LEADERBOARD

async function getAvalancheLeaderboard() {
    const leaderboardContainer = document.getElementById(
        "avalancheLeaderboard"
    );

    if (!leaderboardContainer) {
        console.error("Avalanche leaderboard container not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/leaderboard-4"
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const leaderboard = await response.json();

        console.log("Avalanche Leaderboard:", leaderboard);

        const playerScores = new Map();

        leaderboard.records.forEach(record => {
            const player = record.data.handle;
            const score = Number(record.data.score);

            if (!player || !Number.isFinite(score)) return;

            const playerKey = player.trim().toLowerCase();

            if (
                !playerScores.has(playerKey) ||
                score > playerScores.get(playerKey).score
            ) {
                playerScores.set(playerKey, {
                    handle: player,
                    score: score,
                    duration: record.data.dur,
                    distance: record.data.dist,
                    flips: record.data.flips,
                    combo: record.data.combo
                });
            }
        });

        const topPlayers = [...playerScores.values()]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

        console.table(topPlayers);

        leaderboardContainer.innerHTML = topPlayers.map(
            (player, index) => `
                <div class="leaderboard-player">
                    <span class="player-rank">${index + 1}</span>
                    <span class="player-name">${player.handle}</span>
                    <span class="player-score">
                        ${player.score.toLocaleString()}
                    </span>
                </div>
            `
        ).join("");

    } catch (error) {
        console.error(
            "Unable to load Avalanche leaderboard:",
            error
        );

        leaderboardContainer.innerHTML = `
            <p>Unable to load Avalanche leaderboard.</p>
            <button onclick="getAvalancheLeaderboard()"
                class="getAvalancheLeaderboard">
                Reload
            </button>
        `;
    }
}

getAvalancheLeaderboard();

// FIFTH GAME LEADERBOARD

async function getGame5Leaderboard() {
    const leaderboardContainer = document.getElementById(
        "game5Leaderboard"
    );

    if (!leaderboardContainer) {
        console.error("Fifth leaderboard container not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/leaderboard-5"
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const leaderboard = await response.json();

        console.log("Fifth Game Leaderboard:", leaderboard);

        const playerScores = new Map();

        leaderboard.records.forEach(record => {
            const player = record.data.handle;
            const score = Number(record.data.score);

            if (!player || !Number.isFinite(score)) return;

            const playerKey = player.trim().toLowerCase();

            if (
                !playerScores.has(playerKey) ||
                score > playerScores.get(playerKey).score
            ) {
                playerScores.set(playerKey, {
                    handle: player,
                    score: score
                });
            }
        });

        const topPlayers = [...playerScores.values()]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

        console.table(topPlayers);

        if (topPlayers.length === 0) {
            leaderboardContainer.innerHTML = `
                <p>No scores recorded yet.<br>Be the First!</p>
            `;
            return;
        }

        leaderboardContainer.innerHTML = topPlayers.map(
            (player, index) => `
                <div class="leaderboard-player">
                    <span class="player-rank">${index + 1}</span>
                    <span class="player-name">${player.handle}</span>
                    <span class="player-score">
                        ${player.score.toLocaleString()}
                    </span>
                </div>
            `
        ).join("");

    } catch (error) {
        console.error(
            "Unable to load fifth leaderboard:",
            error
        );

        leaderboardContainer.innerHTML = `
            <p>Unable to load fifth leaderboard.</p>
            <button onclick="getGame5Leaderboard()"
                class="getGame5Leaderboard">
                Reload
            </button>
        `;
    }
}

getGame5Leaderboard();