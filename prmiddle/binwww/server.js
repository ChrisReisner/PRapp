/**
 * Custom UI5 Server middleware API
 * 
 * @param {object} parameters Parameters
 * @param {@ui5/logger/Logger} parameters.log
 *      Logger instance for use in the custom middleware.
 *      This parameter is only provided to custom middleware
 *      extensions defining Specification Version 3.0 and later.
 * @param {@ui5/server.middleware.MiddlewareUtil} parameters.middlewareUtil
 *      Specification version-dependent interface to a
 *      MiddlewareUtil instance. See the corresponding API reference for details:
 *      https://sap.github.io/ui5-tooling/v3/api/@ui5_server_middleware_MiddlewareUtil.html
 * @param {object} parameters.options Options
 * @param {string} parameters.options.configuration
 *      Custom middleware configuration, as defined in the project's ui5.yaml
 * @param {string} parameters.options.middlewareName
 *      Name of the custom middleware.
 *      This parameter is only provided to custom middleware extensions
 *      defining Specification Version 3.0 and later
 * @param {object} parameters.resources Readers for accessing resources
 * @param {module:@ui5/fs.AbstractReader} parameters.resources.all
 *      Reader to access resources of the root project and its dependencies
 * @param {module:@ui5/fs.AbstractReader} parameters.resources.rootProject
 *      Reader to access resources of the root project
 * @param {module:@ui5/fs.AbstractReader} parameters.resources.dependencies
 *      Reader to access resources of the project's dependencies.
 * @returns {function} Middleware function to use
 */

// Importiere die benötigten Module
// const express = require('express');
// const sqlite3 = require('sqlite3').verbose();
// const path = require('path');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const morgan = require('morgan');
// const fs = require('fs');

// server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import bodyParser from 'body-parser';
import morgan from 'morgan';
import debug from 'debug'
import compression from 'compression';
import helmet from 'helmet'
import https from 'https';
import fs from 'fs';

// data models
import Poodle from './models/Poodle.js';
import User from './models/User.js';
import Owner from './models/Owner.js';
import Contest from './models/Contest.js';
import Race  from './models/Race.js';
import Club from './models/Club.js';

//import 'dotenv/config'

//import 'path/path.js';
//import Datastore from '@seald-io/nedb'
//import {Low, JSONFile }  from 'lowdb'
//import SqlLite from 'sqlite3';
import RateLimit from 'express-rate-limit';


// // Importiere alle Modelle
// const Poodle = require('./models/poodle');
// const User = require('./models/User');
// const Owner = require('./models/Owner');
// const Contest = require('./models/Contest');
// const Race = require('./models/Race');
// const Club = require('./models/Club');

// Ermittle das aktuelle Verzeichnis (ES-Module-Äquivalent zu __dirname)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// // Initialisiere Express
const app = express();
const PORT = process.env.PORT || 3029;

const limiter = RateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 40,
});

// Middleware für statische Dateien (korrigierte Pfade)
app.use(express.static(path.join(__dirname, 'webapp'))); // UI5-App
app.use('/resources', express.static(path.join(__dirname, 'webapp', 'resources'))); // UI5-Resources

// Weitere Middleware (CORS, Body-Parser, etc.)
app.use(cors()); // CORS für Cross-Origin-Anfragen
app.use(bodyParser.json()); // JSON-Parsing
app.use(morgan('combined')); // Logging
app.use(compression()); // Compress all routes
// CSP-Konfiguration anpassen
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'none'"],
      connectSrc: ["'self'", "http://127.0.0.1:3028"], // Erlaube DevTools-Verbindung
      scriptSrc: ["'self'"], // Skripte nur von der eigenen Domain
      styleSrc: ["'self'"],  // Styles nur von der eigenen Domain
      // Weitere Direktiven nach Bedarf
    },
  })
);

app.use(express.json({
  limit: '20mb'
}));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//app.use(passport.initialize());
//app.use(passport.authenticate('JWT', {
//    session: false
//}));


//-------------------------- Api ---------------------------

app.get('/api/hallo', (req, res) => {
  res.json({ nachricht: 'Hallo von der API!' });
});


// API-Endpunkte für User
app.get('/api/users', (req, res) => {
  User.findAll((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ data: rows });
  });
});

app.post('/api/users', (req, res) => {
  User.create(req.body, (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ data: user });
  });
});

// API-Endpunkte für Owner
app.get('/api/owners', (req, res) => {
  Owner.findAll((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ data: rows });
  });
});

app.post('/api/owners', (req, res) => {
  Owner.create(req.body, (err, owner) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ data: owner });
  });
});

// API-Endpunkte für Contest, Race, Club analog hinzufügen
// Beispiel für Contest:
app.get('/api/contests', (req, res) => {
  Contest.findAll((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ data: rows });
  });
});

app.post('/api/contests', (req, res) => {
  Contest.create(req.body, (err, contest) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ data: contest });
  });
});

// ... (weitere Endpunkte für Race und Club)

// Server starten

debug(`server.js: initial Start`);

app.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});











// Beispiel-Route: Alle Einträge abrufen
app.get('/api/entries', (req, res) => {
  db.all('SELECT * FROM entries', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ data: rows });
  });
});

// Beispiel-Route: Einen Eintrag hinzufügen
app.post('/api/entries', (req, res) => {
  const { name, value } = req.body;
  db.run(
    'INSERT INTO entries (name, value) VALUES (?, ?)',
    [name, value],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, name, value });
    }
  );
});

// Eigene API-Endpunkte
app.get('/api/RaceNumber', (req, res) => {
  res.json({ nachricht: 'Race' });
});

app.get('/api/RaceResult', (req, res) => {
  res.json({ nachricht: 'next Race' });
  console.log(`RaceResult`);
});

// Starte den Server
app.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
console.log('Statische Dateien:', path.join(__dirname, 'webapp'));  
});

// UI5-Middleware-Export (falls benötigt)
export default function ({ log, middlewareUtil, options, resources }) { 

//  Sie hat Zugriff auf die Express-Objekte req, res und next.
// Hier implementierst du die Logik, die bei jeder Anfrage ausgeführt werden soll (z. B. Logging, Authentifizierung, Datenbankzugriff).


 return async function (req, res, next) {
    // Hier kannst du UI5-spezifische Logik hinzufügen
    next();
  };
};
