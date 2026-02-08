const correctPassword = "NANNA07";

window.addEventListener("load", () => {
  const audio = document.getElementById("bgAudio");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
});

function unlock() {

  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("error");
  const audio = document.getElementById("bgAudio");

  if (input === correctPassword) {

    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("memoryPage").classList.remove("hidden");

    if (audio) {
      audio.pause();
      audio.currentTime = 0;

      setTimeout(() => {
        audio.play().catch(() => {});
      }, 300);
    }

  } else {
    error.textContent = "Wrong password";
  }
}
