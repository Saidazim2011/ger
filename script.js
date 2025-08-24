const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");

const songs = [
  { name: "oqibat.mp3", title: "oqibat 1"},
  { name: "СейчасМонатик.mp3", title: "СейчасМонатик 2" },
  { name: "song3.mp3", title: "Track 3" }
];
let songIndex = 0;
let isPlaying = false;
// === Загрузка трека ===
function loadSong(index) {
  const song = songs[index];
  audio.src = "music/" + song.name;
  title.textContent = song.title;
}
loadSong(songIndex);
// === Воспроизведение ===
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸️";
}
// === Пауза ===
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
}
// === Переключение воспроизведения ===
// playBtn.addEventListener("click", () => {
//   isPlaying ? pauseSong() : playSong();
// });

playBtn.addEventListener("click", () => {
  if(isPlaying){
    pauseSong()
  }else{
    playSong()
  }
});

// === Предыдущий трек ===
prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
  playSong();
});

// === Следующий трек ===
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  playSong();
});

// === Обновление прогресса ===
audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent || 0;

  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

// === Перемотка ===
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

// === Управление громкостью ===
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// === Автоматическое переключение ===
audio.addEventListener("ended", () => {
  nextBtn.click();
});

// === Форматирование времени в mm:ss ===
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}
