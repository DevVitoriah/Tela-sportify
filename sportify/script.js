// ==========================================
// MUSICFY PLAYER
// Parte 1
// ==========================================

// ELEMENTOS

const playButton = document.querySelector(".play");
const progressBar = document.querySelector(".progress input");
const volumeBar = document.querySelector(".player-right input");

const musicTitle = document.querySelector(".music-info h4");
const musicArtist = document.querySelector(".music-info span");
const musicCover = document.querySelector(".music-info img");

const playIcon = playButton.querySelector("i");

const nextButton = document.querySelectorAll(".controls button")[3];
const prevButton = document.querySelectorAll(".controls button")[1];

const heartButton = document.querySelector(".music-info .fa-heart");

const searchInput = document.querySelector(".search-box input");

const playlistCards = document.querySelectorAll(".card");


// ==========================================
// PLAYLIST
// ==========================================

const playlist = [

{
    title: "Blinding Lights",
    artist: "The Weeknd",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
    duration: 225
},

{
    title: "Levitating",
    artist: "Dua Lipa",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600",
    duration: 203
},

{
    title: "Stay",
    artist: "Justin Bieber",
    cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600",
    duration: 180
},

{
    title: "Enemy",
    artist: "Imagine Dragons",
    cover: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=600",
    duration: 214
},

{
    title: "Believer",
    artist: "Imagine Dragons",
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    duration: 205
},

{
    title: "Bad Guy",
    artist: "Billie Eilish",
    cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=600",
    duration: 194
}

];


// ==========================================
// VARIÁVEIS
// ==========================================

let currentMusic = 0;

let playing = false;

let currentTime = 0;

let duration = playlist[0].duration;

let timer = null;


// ==========================================
// CARREGAR MÚSICA
// ==========================================

function loadMusic(index){

    currentMusic = index;

    musicTitle.textContent = playlist[index].title;

    musicArtist.textContent = playlist[index].artist;

    musicCover.src = playlist[index].cover;

    duration = playlist[index].duration;

    currentTime = 0;

    progressBar.value = 0;

}

loadMusic(0);


// ==========================================
// FORMATAR TEMPO
// ==========================================

function formatTime(seconds){

    let min = Math.floor(seconds / 60);

    let sec = seconds % 60;

    if(sec < 10){

        sec = "0" + sec;

    }

    return `${min}:${sec}`;

}


// ==========================================
// TEMPOS DA TELA
// ==========================================

const progressTexts = document.querySelectorAll(".progress span");

progressTexts[0].textContent = "0:00";

progressTexts[1].textContent = formatTime(duration);


// ==========================================
// PLAY
// ==========================================

function playMusic(){

    playing = true;

    playIcon.classList.remove("fa-play");

    playIcon.classList.add("fa-pause");

}


// ==========================================
// PAUSE
// ==========================================

function pauseMusic(){

    playing = false;

    playIcon.classList.remove("fa-pause");

    playIcon.classList.add("fa-play");

}

// ==========================================
// MUSICFY PLAYER
// Parte 2
// ==========================================

// PLAY / PAUSE

playButton.addEventListener("click", () => {

    if (playing) {

        pauseMusic();
        clearInterval(timer);

    } else {

        playMusic();
        startProgress();

    }

});

// ==========================================
// BARRA DE PROGRESSO
// ==========================================

function startProgress() {

    clearInterval(timer);

    timer = setInterval(() => {

        currentTime++;

        let percent = (currentTime / duration) * 100;

        progressBar.value = percent;

        progressTexts[0].textContent = formatTime(currentTime);

        if (currentTime >= duration) {

            nextMusic();

        }

    }, 1000);

}

// ==========================================
// PRÓXIMA MÚSICA
// ==========================================

function nextMusic() {

    currentMusic++;

    if (currentMusic >= playlist.length) {

        currentMusic = 0;

    }

    loadMusic(currentMusic);

    if (playing) {

        startProgress();

    }

}

// ==========================================
// MÚSICA ANTERIOR
// ==========================================

function previousMusic() {

    currentMusic--;

    if (currentMusic < 0) {

        currentMusic = playlist.length - 1;

    }

    loadMusic(currentMusic);

    if (playing) {

        startProgress();

    }

}

// ==========================================
// BOTÕES
// ==========================================

nextButton.addEventListener("click", nextMusic);

prevButton.addEventListener("click", previousMusic);

// ==========================================
// MOVER BARRA DE PROGRESSO
// ==========================================

progressBar.addEventListener("input", () => {

    currentTime = Math.floor((progressBar.value / 100) * duration);

    progressTexts[0].textContent = formatTime(currentTime);

});

// ==========================================
// VOLUME
// ==========================================

let volume = 80;

volumeBar.value = volume;

volumeBar.addEventListener("input", () => {

    volume = volumeBar.value;

});

// ==========================================
// BOTÃO CURTIR
// ==========================================

let liked = false;

heartButton.addEventListener("click", () => {

    liked = !liked;

    if (liked) {

        heartButton.classList.remove("fa-regular");

        heartButton.classList.add("fa-solid");

        heartButton.style.color = "#1db954";

    } else {

        heartButton.classList.remove("fa-solid");

        heartButton.classList.add("fa-regular");

        heartButton.style.color = "";

    }

});

// ==========================================
// MUSICFY PLAYER
// Parte 3 (Final)
// ==========================================

// PESQUISA DE PLAYLISTS

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    playlistCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// ==========================================
// CLICAR EM UM CARD
// ==========================================

playlistCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        if (index < playlist.length) {

            loadMusic(index);

            playMusic();

            startProgress();

        }

    });

});

// ==========================================
// TECLAS DE ATALHO
// ==========================================

document.addEventListener("keydown", (event) => {

    // Espaço = Play/Pause

    if (event.code === "Space") {

        event.preventDefault();

        if (playing) {

            pauseMusic();
            clearInterval(timer);

        } else {

            playMusic();
            startProgress();

        }

    }

    // Próxima música

    if (event.code === "ArrowRight") {

        nextMusic();

    }

    // Música anterior

    if (event.code === "ArrowLeft") {

        previousMusic();

    }

});

// ==========================================
// DUPLO CLIQUE NA CAPA
// ==========================================

musicCover.addEventListener("dblclick", () => {

    liked = !liked;

    if (liked) {

        heartButton.classList.remove("fa-regular");
        heartButton.classList.add("fa-solid");
        heartButton.style.color = "#1db954";

    } else {

        heartButton.classList.remove("fa-solid");
        heartButton.classList.add("fa-regular");
        heartButton.style.color = "";

    }

});

// ==========================================
// ANIMAÇÃO DOS CARDS
// ==========================================

playlistCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

// ==========================================
// MENSAGEM NO CONSOLE
// ==========================================

console.log(`
🎵 ==============================
        MUSICFY PLAYER
==============================
Projeto desenvolvido em:
✔ HTML5
✔ CSS3
✔ JavaScript

Interface inspirada no Spotify.
==============================
`);

// ==========================================
// INICIALIZAÇÃO
// ==========================================

window.addEventListener("load", () => {

    loadMusic(0);

    progressBar.value = 0;

    progressTexts[0].textContent = "0:00";

    progressTexts[1].textContent = formatTime(duration);

});


// PARTE DO AUDIO
const audio = document.getElementById("audio");

const playlist = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    cover: "assets/img/blindinglights.jpg",
    src: "assets/music/blindinglights.mp3"
  },
  {
    title: "Believer",
    artist: "Imagine Dragons",
    cover: "assets/img/believer.jpg",
    src: "assets/music/believer.mp3"
  }
];

function loadMusic(index) {
    audio.src = playlist[index].src;
    musicTitle.textContent = playlist[index].title;
    musicArtist.textContent = playlist[index].artist;
    musicCover.src = playlist[index].cover;
}
