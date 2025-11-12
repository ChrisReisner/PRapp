# PRweb - Frondtendmodule der PRAPP Anwendung
Das PRweb ist ein NPM Modul, das mit open UI5 realisiert wird.
![DPK-PudelClub](webapp/mimes/images/DPK.png)
1. npm i 
2. npm run start 

Kein build wird gebraucht, da die Anwendung aus dem webapp Verzeichnis angestartet wird.


```prapp/
 ├── prweb/
 │ ├── dist
 │ ├── webapp
 │ │ └── controller
 │ │ └── mimese
 │ │ └── view
 │ └── package.json
```

## Entwicklung

testen des Produktiven Builds : 
npm run build 
npm run start:saplocal


npm i 
npm run build_dev

Kopiert vor allem die Web  Entwicklung ins Projektverzeichnis

### eigene Fonts
https://community.sap.com/t5/technology-blogs-by-members/enhance-ui5-app-with-custom-icon-fonts/ba-p/13179733
https://freesvg.org/

## Build 
npm run build erzeugt eine lauffähige Version im Verzeichnis dist. 
Dieses Paket wird im Rahmen des gesamtbuilds nach prmiddle  kopiert. 

## Produktives System

 Das produktive wird über PR middle angestossen.


1. npm i 
2. npm run start

## weitere Rechte 

ICONS 
SAP UI5 icons 

<a href="https://vectorified.com/pictogram-vector">Pictogram Vector</a>


