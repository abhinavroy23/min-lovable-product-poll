// Paste the web app config from Firebase console → Project settings → Your apps (public by design).
export const firebaseConfig = {
  apiKey: "AIzaSyA6oZZqzBPCpfIR-AxCKyEp-5a9l8hKl5s",
  authDomain: "mlp-lovable-demo.firebaseapp.com",
  databaseURL: "https://mlp-lovable-demo-default-rtdb.firebaseio.com",
  projectId: "mlp-lovable-demo",
  storageBucket: "mlp-lovable-demo.firebasestorage.app",
  messagingSenderId: "711904475005",
  appId: "1:711904475005:web:ea948ff4ce8a3f4037be14"
};

export const POLL_PATH = "polls/lovable";

export const QUESTION =
  "Last December we said we didn't want to build an MVP — we wanted an MLP: a Minimum Lovable Product. Is what you've seen today lovable?";

export const OPTIONS = [
  { key: "yes", emoji: "❤️", label: "Yes, it's lovable" },
  { key: "getting_there", emoji: "🌱", label: "Getting there" },
];
