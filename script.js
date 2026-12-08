const audio = document.getElementById("audio");
const lyricsElement = document.getElementById("lyrics");

const startButton = document.getElementById("startMusic");

startButton.addEventListener("click", async () => {
  try {
    await audio.play();
    startButton.style.display = "none";
  } catch (error) {
    console.error("Could not start audio:", error);
  }
});

let lyrics = [];
let currentLyricIndex = -1;

// ========================================
// GET LYRICS FROM LRCLIB
// ========================================

async function getLyrics(title, artist) {
  const url = new URL("https://lrclib.net/api/get");

  url.searchParams.set("track_name", title);
  url.searchParams.set("artist_name", artist);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Lyrics not found");
  }

  return await response.json();
}

// ========================================
// PARSE LYRICS
// ========================================

function parseLyrics(syncedLyrics) {
  return syncedLyrics
    .split("\n")
    .map((line) => {
      const match = line.match(/\[(\d{2}):(\d{2}\.\d+)\]\s*(.*)/);

      if (!match) return null;

      const minutes = Number(match[1]);
      const seconds = Number(match[2]);

      return {
        time: minutes * 60 + seconds,
        text: match[3],
      };
    })
    .filter(Boolean);
}

// ========================================
// LOAD LYRICS
// ========================================

async function loadLyrics(title, artist) {
  try {
    const result = await getLyrics(title, artist);

    if (!result.syncedLyrics) {
      throw new Error("No synchronized lyrics available");
    }

    lyrics = parseLyrics(result.syncedLyrics);

    currentLyricIndex = -1;
    console.log("Lyrics loaded:", lyrics);
  } catch (error) {
    console.error(error);
    lyrics = [];
  }
}

// ========================================
// DISPLAY FLOATING LYRICS
// ========================================

function displayLyric(text) {
  lyricsElement.classList.remove("show");

  // Wait for the fade-out before showing the next lyric
  setTimeout(() => {
    lyricsElement.textContent = text;

    lyricsElement.classList.add("show");
  }, 100);
}

function hideLyric() {
  lyricsElement.classList.remove("show");
}

// ========================================
// CHECK SONG TIMESTAMP
// ========================================

audio.addEventListener("timeupdate", () => {
  const currentTime = audio.currentTime;

  let newIndex = -1;

  for (let i = 0; i < lyrics.length; i++) {
    if (currentTime >= lyrics[i].time) {
      newIndex = i;
    } else {
      break;
    }
  }

  if (newIndex === currentLyricIndex) return;

  currentLyricIndex = newIndex;

  if (newIndex === -1) {
    hideLyric();
  } else {
    displayLyric(lyrics[newIndex].text);
  }
});
