import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from './firebase'

function notesCollection() {
  if (!db) throw new Error('Firebase is not configured yet.')
  return collection(db, 'notes')
}

export function subscribeToNotes(userId, onNotes, onError) {
  const notesQuery = query(
    notesCollection(),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
  )

  return onSnapshot(
    notesQuery,
    (snapshot) => onNotes(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))),
    onError,
  )
}

export function createNote(userId, title, content) {
  return addDoc(notesCollection(), {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  })
}

export function updateNote(noteId, title, content) {
  if (!db) throw new Error('Firebase is not configured yet.')
  return updateDoc(doc(db, 'notes', noteId), {
    title: title.trim(),
    content: content.trim(),
  })
}

export function deleteNote(noteId) {
  if (!db) throw new Error('Firebase is not configured yet.')
  return deleteDoc(doc(db, 'notes', noteId))
}
