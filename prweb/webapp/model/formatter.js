sap.ui.define([
    "sap/ui/model/json/JSONModel", "sap/base/Log", "sap/ui/core/Core", "sap/m/MessageToast"
], function (JSONModel, Log, Core, MessageToast) {
    "use strict";

    return {
        /**
         * Rounds the number unit value to 2 digits
         * @public
         * @param {string} sValue the number string to be rounded
         * @returns {string} sValue with 2 digits rounded
         */
        numberUnit: function (sValue) {
            if (!sValue) {
                return '';
            }
            return parseFloat(sValue).toFixed(2);
        },
        /**
         * 
         * ??? Improve Formating of Longteext (Notes)
         * Splits the FSM Remark String
         *
         * @public
         * @param {sValue} the FSM Ticket remark  
         * @returns {string} OrderStatus state for SaPUUI5 control
         */
        extractRemark: function (sValue) {
            var aRes = sValue.split('---------');
            return aRes[1];
        },
        ovwSubject: function (sSubject) {
            var sShortSubject = sSubject.substring(0, 20);
            return sShortSubject;
        },
        /**
         * 
         * Provides a semantic state to indicate the  status based on Service Call.
         * gets the status Code out of FSM, returning 
         *https://sapui5.hana.ondemand.com/#/api/sap.ui.core.ValueState
         *??? Translate texts
         * @depricated 
         * @public
         * @param {sStatusCode} negative FSM Status 
         * @returns {string} OrderStatus state for SAPUI5 control
         */
        serviceState: function (sStatusCode) {
            var istatus = FsmToUtils.formatStatus(sStatusCode);
            switch (istatus) {
                case 0:
                    // Anweisungen werden ausgeführt,
                    return 'Error';
                case 1:
                    // Anweisungen werden ausgeführt,
                    return 'Error';
                case 2:
                    // Anweisungen werden ausgeführt,
                    return 'Information';
                case 3:
                    return 'Success';
                case 4:
                    return 'Success';
                default:
                    // Anweisungen werden ausgeführt,
                    // falls keine der case-Klauseln mit expression übereinstimmt
                    return 'None';
            }
            return 'Error';
        },
      

        /**
         * This is the BASF User Status.
         * See also technical specification 
         * @public
         * @param {number} sStatusCode code of ticket status FSM
         * @returns {string} ObjectStatus icon
         */
        statusIcon: function (sStatusCode) {
            switch (sStatusCode) {
                case 1:
                    return 'sap-icon://create';
                case 2:
                    return 'sap-icon://open-folder';
                case 3:
                    return 'sap-icon://vds-file';
                case 4:
                    return 'sap-icon://technical-object';
                case 5:
                    return 'sap-icon://complete';
                case 6:
                    return 'sap-icon://cancel-maintenance';
                case -1:
                    return 'sap-icon://message-error';
                default:
                    return 'sap-icon://message-error';
            }
        },
        /**
         * Formater Method needed for Progress indicator
         * @public
         * @param {number} sStatusCode code of ticket status FSM
         * @returns {string} ProgressIndicator value
         */
        ticketProgress: function (sStatusCode) {
            switch (sStatusCode) {
                case 1:
                    return '10';
                case 2:
                    return '25';
                case 3:
                    return '40';
                case 4:
                    return '70';
                case 5:
                    return '100';
                case -1:
                    return '0';
                default:
                    return '90'; // Checkout case
            }
        },
     
        /**
         * Method for formatting the contact person name display
         * @param {Object} oContact parameter that contains the entire contact person information
         * @returns {String} the formatted contact person name
         * @public
         */
        contactName: function (oContact) {
            if (oContact) {
                return `${oContact.firstName} ${oContact.lastName}`;
            } else {
                return '';
            }
        },
        /**
         * Method for formatting the contact person email display
         * @param {Object} oContact parameter that contains the entire contact person information
         * @returns {String} the formatted contact person email
         * @public
         */
        contactEmail: function (oContact) {
            if (oContact) {
                return oContact.emailAddress;
            } else {
                return '';
            }
        },
        /**
         * Provides a semantic state to indicate the ticket priority
         *
         * @public
         * @param {string} sPriority priority of a ticket
         * @returns {string} semantic priority of a ticket
         */
        servicePriority: function (sPriority) {
            // No case for medium as it stays in black color
            sPriority = sPriority ? sPriority.toUpperCase() : '';
            switch (sPriority) {
                case 'HOCH':
                case 'HIGH':
                    return 'Error';
                case 'MITTEL':
                case 'MEDIUM':
                    return 'Warning';
                case 'NIEDRIG':
                case 'LOW':
                    return 'Success';
            }
        },

        /**
         * Provides a formatted text of a ticket priority
         * @public
         * @param {string} sPriorityText priority of a ticket
         * @returns {string} formatted priority text of a ticket 
         */
        servicePriorityText: function (sPriorityText) {
           const resourceBundle = this.getView().getModel("i18n").getResourceBundle();
           return resourceBundle.getText(`priority${sPriorityText}`);
        }

    
    };
});