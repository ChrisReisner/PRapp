# PRAPP - Pudel Renne 
Eine Anwendung zur organisation von Hunderennen.
![DPK-PudelClub](prweb/binwww/webapp/mimes/images/DPK.png)

Sie benötigt die beiden Module
- prWeb eine UI5 basierte Anwendung
- prmiddle eine RESTFul API middelware zur Speicherung der Daten



## Build das Bauen der Anwendung 
Die aus dem git Repository geladene Anwendung kann mit 
npm run build
gebaut werden. 

Es entsteht ein Artefakt im Outputdirectory das auf Test und Produktive Server deployed werden kann. 

## deploy auf test und Prod 

Wird das Artefakt auf einen Test / Prod Server geladen, sind folgende Schritte auszuführen : 
A) npm i
B) npm run build


Dort sind die spezifischen env. Variablen einzusetzen 
C) npm run start

# Pipeline
Jenkins und ANT 

# Dokumentation 
Im Verzeichnis doc liegt eine DOku für auch den Aufbau der produktiven Infrastruktur vor . 
