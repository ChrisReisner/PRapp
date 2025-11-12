// genericModel.js
import sqlite3 from 'sqlite3';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new sqlite3.Database(join(__dirname, 'database.sqlite'), (err) => {
  if (err) {
    console.error('Fehler beim Öffnen der Datenbank:', err.message);
  } else {
    console.log('Verbunden mit der SQLite-Datenbank.');
  }
});

export default function createModel(config) {
  const { tableName, fields } = config;

  db.serialize(() => {
    const columns = fields
      .map((field) => `${field.name} ${field.type}${field.required ? ' NOT NULL' : ''}`)
      .join(', ');
    db.run(`
      CREATE TABLE IF NOT EXISTS ${tableName} (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ${columns},
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  });

  return {
    findAll: (callback) => {
      db.all(`SELECT * FROM ${tableName}`, [], callback);
    },
    findById: (id, callback) => {
      db.get(`SELECT * FROM ${tableName} WHERE id = ?`, [id], callback);
    },
    create: (data, callback) => {
      const columns = fields.map((field) => field.name).join(', ');
      const placeholders = fields.map(() => '?').join(', ');
      const values = fields.map((field) => data[field.name]);
      db.run(
        `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`,
        values,
        function (err) {
          callback(err, { id: this.lastID, ...data });
        }
      );
    },
    update: (id, data, callback) => {
      const setClauses = fields.map((field) => `${field.name} = ?`).join(', ');
      const values = fields.map((field) => data[field.name]);
      db.run(`UPDATE ${tableName} SET ${setClauses} WHERE id = ?`, [...values, id], callback);
    },
    delete: (id, callback) => {
      db.run(`DELETE FROM ${tableName} WHERE id = ?`, [id], callback);
    },
  };
}
