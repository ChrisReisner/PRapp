# PRAPP - Pudel Rennen ![DPK-PudelClub](prweb/webapp/mimes/images/DPK.png)
Eine Anwendung zur Organisation von Hunderennen.
Die Anwendungdient zur elektronischen Erfassungen von Anmeldungen und der Zeitnahme.
Sie soll die Verwaltung der Rennteilnehmer in verschiedenen Wettbewerbsgruppen organisieren und die Ergebnisse ermitteln. 

## Nutzung 
### Installieren der Anwendung 

Als Ergebnis des build-Prozesses stehen zwei Artefakte zur Verfügung :

- prapp.zip  
- prapp*<X.X.X>*<yyyymmddhhmm>.tar

beide Archive enthalten den selben generierten lauffähigen Code. Es ist nur ein Archiv nötig. 
Es ist empfohlen das ZIP Archiv zu benutzen.  
`unzip prapp.zip`

Das tar Archiv dient zum schnellen Backup von Artefakten.



### Aufbau der Anwendung 

Sie benötigt die beiden Module
- prWeb eine UI5 basierte Anwendung
- prmiddle eine RESTFul API Middelware zur Speicherung der Daten


## Anpassung und Weiterentwicklung

### Build das Bauen der Anwendung 
Die aus dem git-Repository geladene Anwendung kann mit <br>
`npm i` Laden der benötigten Laufzeitbilbliotheken auf die lokale Instanz<br>
`npm run build` <br>
gebaut werden. 

Es entsteht ein Artefakt im Outputdirectory das auf Test und Produktive Server deployed werden kann. 

### deploy auf test und Prod 


### Pipeline
Jenkins wird als Pipe noch nicht benutzt.

## Dokumentation 
Im Verzeichnis doc liegt eine Doku für den Aufbau der produktiven Infrastruktur vor. Die Doku wurde mit tex erstellt und ist Teil der Anwendung. Sie liegt im Verzeichnis  
**doc/**

## geplante Erweiterungen

Als Erweiterungen sind angedacht :

- Direktes Erzeugung ud Druck der Urkunden
- Informationen über den Stand des Rennens zur Laufzeit 
- Anschluss einer Lichtschranke zur automatischen Zeitmessung.

Viel Spass 

