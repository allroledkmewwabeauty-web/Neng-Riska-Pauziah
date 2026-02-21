// ================= CONFETTI LUXURY =================
function startConfetti() {
  const colors = ["#d4af7a", "#f5e6c8", "#ede7db"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.width = Math.random() * 6 + 4 + "px";
    c.style.height = Math.random() * 14 + 8 + "px";
    c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    c.style.opacity = Math.random() * 0.4 + 0.6;
    c.style.borderRadius = "2px";
    c.style.animation = `fall ${Math.random() * 6 + 6}s linear infinite`;
    document.body.appendChild(c);
  }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  to { transform: translateY(110vh); }
}
`;
document.head.appendChild(style);

// ================= FIREBASE COMPAT =================
const firebaseConfig = {
  apiKey: "AIzaSyCaqmRJYwai1yTFXvjFZydSxzLuRKSlrBA",
  authDomain: "birthdaynrp.firebaseapp.com",
  projectId: "birthdaynrp",
  storageBucket: "birthdaynrp.firebasestorage.app",
  messagingSenderId: "1098689857711",
  appId: "1:1098689857711:web:7f59caa67a325fa1f2ac5a"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ================= UCAPAN =================
const form = document.getElementById("wishForm");
const wishList = document.getElementById("wishList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  db.collection("wishes").add({
    name: form.name.value,
    message: form.message.value,
    time: firebase.firestore.FieldValue.serverTimestamp()
  });

  form.reset();
});

db.collection("wishes")
  .orderBy("time", "desc")
  .onSnapshot((snapshot) => {
    wishList.innerHTML = "<h3>Warm Wishes 🤍</h3>";
    snapshot.forEach((doc) => {
      const d = doc.data();
      wishList.innerHTML += `
        <div class="wish-card">
          <strong>${d.name}</strong>
          <p>${d.message}</p>
        </div>
      `;
    });
  });

// ================= OVERLAY MUSIC =================
const music = document.getElementById("music");
const overlay = document.getElementById("musicOverlay");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {
  music.play();
  overlay.style.display = "none";
  startConfetti(); // 🎉 CONFETTI MULAI SETELAH KLIK
});