# PRmiddle - Backendmodule der PRAPP Anwendung

Das prmiddle ist ein NPM Modul, das nur zusammen mit dem PRweb Module funktioniert.
![DPK-PudelClub](binwww/webapp/mimes/images/DPK.png)

Voraussetzung : 
in PRWeb wurde npm run build aufgerufen 

1. npm i
2. npm run build_dev 
Es werden die kompilierten Dateien aus dem prweb/dist Verzeichnis verwendet. 
3. npm run start

```prapp/
 ├── prmiddle/
 │ ├── binwww/
 │ │ └── config.js
 │ ├── dist
 │ ├── spec
 │ └── package.json
```

 Die Sourcen liegen in prmiddle.
 Beim bauen wird das dist Verzeichnis mit den für die produktive Umgebung nötigen Sourcen befüllt.

 prmiddle startet einen Express server, der die Frontendanwendung als static Anwendung anbietet.
 Diese benütigt daher Artefakte aus der PR Web Anwendung.
 der build kopiert daher aus der Anwendung prweb das dist Verzeichnis nach webapp
 ./prweb/dist  nach ./binwww/webapp"

pr middle wurde per Copilot optimiert

## Entwicklung

npm run start


Merke :
Zur Verwendung "Crossover" Windows uns Linux :

const path = require('path');
const outputPath = path.join(__dirname, 'dist', 'assets');
und VErwendung von RIMRAF, ncp, etc.
## build & pipe
Zum Bauen einer transportierbaren Anwendung benötigt es nur ! 
npm run  build
das wird vom BuildProzess der prapp aufgerufen.

Der Build Prozess löscht das dist Verzeichnis. 
Er kopiert die compilierten Daten von prWeb ins webapp Verzeichnis, sozusagen als content.
Dann wird die prmiddel Scripts "optimiert" auf das dist Verzeichnis gebracht.

## Produktives System

 Das produktive wird angestossen mit

1. npm i
2. npm run start


# ToDo

Optimierung der common JS Files ist noch offen 
Datenbank austausch beim Deploy /befüllen / Backup