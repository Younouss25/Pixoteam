// Configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDs9mapr0u-IGr9pkvq8YYq9SmhHJYT1uE",
  authDomain: "pixochat-5b8b9.firebaseapp.com",
  projectId: "pixochat-5b8b9",
  storageBucket: "pixochat-5b8b9.appspot.com", // ⚠️ corrigé ici !
  messagingSenderId: "974545993617",
  appId: "1:974545993617:web:346c5542bd197eee582430",
  measurementId: "G-Q731X4GJKG"
};

// Initialisation Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Surveillance de l’état de connexion
auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("auth").style.display = "none";
    document.getElementById("chat").style.display = "block";

    db.collection("messages").orderBy("timestamp")
      .onSnapshot(snapshot => {
        const messages = document.getElementById("messages");
        messages.innerHTML = "";
        snapshot.forEach(doc => {
          const data = doc.data();
          messages.innerHTML += `<div><b>${data.user}:</b> ${data.text}</div>`;
        });
      });
  } else {
    document.getElementById("auth").style.display = "block";
    document.getElementById("chat").style.display = "none";
  }
});

// Fonctions d’auth
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.createUserWithEmailAndPassword(email, password).catch(alert);
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, password).catch(alert);
}

function logout() {
  auth.signOut();
}

// Envoi d’un message
function sendMessage() {
  const message = document.getElementById("message").value;
  if (!message.trim()) return;

  db.collection("messages").add({
    text: message,
    user: auth.currentUser.email,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });

  document.getElementById("message").value = "";
}
