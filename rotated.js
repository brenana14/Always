let lyricsLoaded = false;
let lyricsTimer;

function checkOrientation() {
  const landscape = window.innerWidth > window.innerHeight;

  document.body.classList.toggle("rotated", landscape);

  if (landscape) {
    if (!lyricsLoaded) {
      lyricsLoaded = true;

      lyricsTimer = setTimeout(async () => {
        await loadLyrics("Always", "Daniel Caesar");

        audio.play().catch(console.error);
      }, 1000);
    }
  } else {
    // Stop everything when returning to portrait
    lyricsLoaded = false;

    clearTimeout(lyricsTimer);

    audio.pause();
    audio.currentTime = 0;

    hideLyric();
    lyrics = [];
    currentLyricIndex = -1;
  }
}

window.addEventListener("resize", checkOrientation);
window.addEventListener("orientationchange", checkOrientation);

checkOrientation();
