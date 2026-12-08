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

        console.log("Landscape detected. Ready to play.");
      }, 1000);
    }
  } else {
    lyricsLoaded = false;

    clearTimeout(lyricsTimer);

    // Pause without resetting the song.
    audio.pause();

    hideLyric();
    currentLyricIndex = -1;
  }
}

window.addEventListener("resize", checkOrientation);
window.addEventListener("orientationchange", checkOrientation);

checkOrientation();
