import * as SQLite from 'expo-sqlite';


const dbPromise = SQLite.openDatabaseAsync('chatApp.db');

export default dbPromise;