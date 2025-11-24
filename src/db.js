import Dexie from 'dexie';

export const db = new Dexie('boatDatabase');

db.version(1).stores({
  quotes: '++id, text, authorId, bookId, starred',
  authors: '++id, name',
  books: '++id, title, authorId'
});
