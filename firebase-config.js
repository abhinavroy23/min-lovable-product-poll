// Paste the web app config from Firebase console → Project settings → Your apps (public by design).
export const firebaseConfig = {
  apiKey: "REPLACE_ME",
  authDomain: "REPLACE_ME.firebaseapp.com",
  databaseURL: "https://REPLACE_ME-default-rtdb.firebaseio.com",
  projectId: "REPLACE_ME",
  appId: "REPLACE_ME",
};

export const POLL_PATH = "polls/lovable";

export const QUESTION =
  "Last December we said we didn't want to build an MVP — we wanted an MLP: a Minimum Lovable Product. Is what you've seen today lovable?";

export const OPTIONS = [
  { key: "yes", emoji: "❤️", label: "Yes, it's lovable" },
  { key: "getting_there", emoji: "🌱", label: "Getting there" },
];
