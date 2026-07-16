// Base URL for TMDB images
const imgBaseUrl = "https://image.tmdb.org/t/p/original";

// Sample Movie Data (Normally fetched from an API like TMDB)
const netflixOriginals = [
    { name: "Stranger Things", path: "/rqeYMLryjcawh2JePnCVlj04eM0.jpg" },
    { name: "The Boys", path: "/8uO0gUM8JnARNGqiYdTvORePsnH.jpg" },
    { name: "Squid Game", path: "/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg" },
    { name: "The Witcher", path: "/mo0FP1ZTC72W11P2d28C6Y7LwUf.jpg" },
    { name: "Game of Thrones", path: "/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg" },
    { name: "Money Heist", path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg" },
    { name: "Breaking Bad", path: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg" },
    { name: "Peaky Blinders", path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg" },
    { name: "Stranger Things 2", path: "/49WJfeN0moxb9IPfGn8OS2j26gX.jpg" }
];

const trendingNow = [
    { name: "The Batman", path: "/q6y0Go1tsGEsmtFryDOJo3dEN21.jpg" },
    { name: "Avengers", path: "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" },
    { name: "Joker", path: "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg" },
    { name: "Spider-Man", path: "/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg" },
    { name: "Dark Knight", path: "/rCzpDGLbOoPwLjy3OAm5OUcvUZ5.jpg" },
    { name: "Dark Knight Rises", path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { name: "Lion King", path: "/tMefBSflR6PGQLvLuPEoVKURmEg.jpg" },
    { name: "Avatar", path: "/nJUHX3XL1jMkk8honUZnUmudFb9.jpg" }
];

const topRated = [
    { name: "Dilwale Dulhania", path: "/2CAL2433ZeIkinf8DpRsGWflnIQ.jpg" },
    { name: "Godfather", path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" },
    { name: "John Wick", path: "/vVpEOvdxVBP2aV166j5Xlvb5Cdc.jpg" },
    { name: "Fight Club", path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg" },
    { name: "Dark Knight Rises", path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { name: "Forrest Gump", path: "/saHP97rTPS5eLmrLQEcANmKrsFl.jpg" },
    { name: "Parasite", path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
    { name: "Oppenheimer", path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" }
];

const actionMovies = [
    { name: "John Wick", path: "/vVpEOvdxVBP2aV166j5Xlvb5Cdc.jpg" },
    { name: "Fast & Furious", path: "/RYMX2wcKCBAr24UyPD7xwmja8y.jpg" },
    { name: "Spider-Man", path: "/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg" },
    { name: "Avengers", path: "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" },
    { name: "The Batman", path: "/q6y0Go1tsGEsmtFryDOJo3dEN21.jpg" },
    { name: "Avatar", path: "/nJUHX3XL1jMkk8honUZnUmudFb9.jpg" },
    { name: "Dark Knight", path: "/rCzpDGLbOoPwLjy3OAm5OUcvUZ5.jpg" },
    { name: "Joker", path: "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg" }
];

// Function to populate rows with images
function populateRow(containerId, movies, isLarge = false) {
    const container = document.getElementById(containerId);
    
    movies.forEach(movie => {
        const item = document.createElement("div");
        item.className = "row__item";
        
        const img = document.createElement("img");
        img.src = `${imgBaseUrl}${movie.path}`;
        img.className = `row__poster ${isLarge ? "row__posterLarge" : ""}`;
        img.alt = movie.name;
        
        const titleContainer = document.createElement("div");
        titleContainer.className = "row__title-container";

        const title = document.createElement("p");
        title.className = "row__movieName";
        title.innerText = movie.name;
        
        const downloadIcon = document.createElement("i");
        downloadIcon.className = "fas fa-download row__download-icon";
        
        titleContainer.appendChild(title);
        titleContainer.appendChild(downloadIcon);
        
        item.appendChild(img);
        item.appendChild(titleContainer);
        
        // Add click event to open modal
        item.addEventListener("click", () => openModal(movie));
        
        container.appendChild(item);
    });
}

// Populate the UI
document.addEventListener("DOMContentLoaded", () => {
    populateRow("originals", netflixOriginals, true);
    populateRow("trending", trendingNow);
    populateRow("top-rated", topRated);
    populateRow("action", actionMovies);
});

// Navbar Scroll Effect
const nav = document.getElementById("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
        nav.classList.add("nav--black");
    } else {
        nav.classList.remove("nav--black");
    }
});

// Row Scrolling Logic
document.querySelectorAll('.row__container').forEach(container => {
    const leftBtn = container.querySelector('.slider-btn-left');
    const rightBtn = container.querySelector('.slider-btn-right');
    const row = container.querySelector('.row__posters');

    leftBtn.addEventListener('click', () => {
        row.scrollLeft -= row.clientWidth - 100;
    });

    rightBtn.addEventListener('click', () => {
        row.scrollLeft += row.clientWidth - 100;
    });
});

// Modal Logic
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalVideo = document.getElementById('modalVideo');

function openModal(movie) {
    modalTitle.innerText = movie.name;
    // Using a sample YouTube trailer ID
    modalVideo.src = "https://www.youtube.com/embed/b9EkMc79ZSU?autoplay=1&mute=1&controls=0";
    modalOverlay.classList.add('active');
}

function closeModal() {
    modalOverlay.classList.remove('active');
    modalVideo.src = ""; // Stop playing video when closed
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal(); // Close if clicked outside modal body
});
