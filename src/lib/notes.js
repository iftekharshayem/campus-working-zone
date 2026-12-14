import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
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
  // Filter by owner in Firestore, then sort locally. This avoids requiring
  // a composite index for the userId + createdAt query.
  const notesQuery = query(
    notesCollection(),
    where('userId', '==', userId),
  )

  return onSnapshot(
    notesQuery,
    (snapshot) => {
      const notes = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
      notes.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() ?? 0
        const bTime = b.createdAt?.toMillis?.() ?? 0
        return bTime - aTime
      })
      onNotes(notes)
    },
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
