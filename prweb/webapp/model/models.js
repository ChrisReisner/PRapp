sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function(JSONModel, Device) {
    "use strict";

    return {
        /**
         * Erstellt ein Modell für Geräteinformationen.
         * @returns {sap.ui.model.json.JSONModel} Modell mit Geräteinformationen.
         */
        createDeviceModel: function() {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        /**
         * Erstellt ein Modell für i18n-Texte.
         * @param {string} sBundleName Name der i18n-Datei.
         * @returns {sap.ui.model.resource.ResourceModel} Modell mit i18n-Texte.
         */
        createResourceModel: function(sBundleName) {
            var oModel = new sap.ui.model.resource.ResourceModel({
                bundleName: sBundleName
            });
            return oModel;
        },

        /**
         * Erstellt ein benutzerdefiniertes JSON-Modell.
         * @param {object} oData Daten für das Modell.
         * @param {string} sModelName Name des Modells.
         * @returns {sap.ui.model.json.JSONModel} Benutzerdefiniertes JSON-Modell.
         */
        createCustomJSONModel: function(oData, sModelName) {
            var oModel = new JSONModel(oData);
            oModel.setDefaultBindingMode("TwoWay");
            return oModel;
        }
    };
});

