import {
  collection, doc, setDoc, getDoc, getDocs, deleteDoc,
  query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// Data layout in Firestore:
//   users/{uid}/chats/{chatId} -> { title, messages: [{role, text}], updatedAt }

export const newChatId = () => crypto.randomUUID();

// Save (or update) one conversation. Call it after each reply.
export async function saveChat(uid, chatId, messages) {
  if (!uid || !messages.length) return; // guests are never saved
  const firstUser = messages.find((m) => m.role === "user");
  const title = (firstUser?.text || "New chat").slice(0, 60);
  await setDoc(
    doc(db, "users", uid, "chats", chatId),
    { title, messages, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// List a user's chats, newest first (for a sidebar or history list).
export async function listChats(uid) {
  const q = query(collection(db, "users", uid, "chats"), orderBy("updatedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, title: d.data().title }));
}

// Open one saved chat.
export async function loadChat(uid, chatId) {
  const snap = await getDoc(doc(db, "users", uid, "chats", chatId));
  return snap.exists() ? snap.data().messages : [];
}

export const deleteChat = (uid, chatId) =>
  deleteDoc(doc(db, "users", uid, "chats", chatId));