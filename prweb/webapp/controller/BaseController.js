// @ts-nocheck
sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/UIComponent", 
	"sap/m/library", 
	"sap/base/Log",
	'sap/m/MessageToast',
	"sap/ui/core/routing/History",
	"sap/ui/core/Fragment",
	"sap/m/Dialog",
    "sap/m/Button"
    
], function (Controller,  JSONModel,  UIComponent,  mobileLibrary, Log, MessageToast, History,Fragment,Dialog, Button) {
	"use strict";
    var URLHelper = mobileLibrary.URLHelper;
	    /**
		 * Base Class for Application 
		 * @class
		 * @param {sap.ui.core.mvc.Controller} Controller  reference to the core controller
		 * @alias com.supersoft1984.prapp.controller.ErrorHandler
		 */
	return Controller.extend("com.supersoft1984.prapp.controller.BaseController", {

		getRouter: function () {
			return UIComponent.getRouterFor(this);
		},

		/**
			  * Convenience method for getting the view model by name.
			  * @public
			  * @param {string} [sName] the model name
			  * @returns {sap.ui.model.Model} the model instance
			  */
		getModel: function (sName) {
			return this.getView().getModel(sName);
		},

		/**
		 * Convenience method for setting the view model.
		 * @public
		 * @param {sap.ui.model.Model} oModel the model instance
		 * @param {string} sName the model name
		 * @returns {sap.ui.mvc.View} the view instance
		 */
		setModel: function (oModel, sName) {
			return this.getView().setModel(oModel, sName);
		},


        /**
		 * Hide an element of the screen
         * @param {Object} oElement parameter object
		 * @public
		 */
        hideElement: function (oElement) {
            if (oElement) {
                oElement.setVisible(false);
            }
        },


		onNavBack: function () {
			var oHistory, sPreviousHash;

			oHistory = History.getInstance();
			sPreviousHash = oHistory.getPreviousHash();

			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				this.getRouter().navTo("appHome", {}, true /*no history*/);
			}
		},
	
		/** Navigation über den footer
		 * Method for navigation back to home screen
		 * @public
		 *
		 */
		onHomeButtonClicked: function () {
			var oHistory, sPreviousHash;

			oHistory = History.getInstance();
			sPreviousHash = oHistory.getPreviousHash();

			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				this.getRouter().navTo("appHome", {}, true /*no history*/);
			}
        		
		}
					/**
				* generate about for Additional Infos 
				* @see https://blogs.sap.com/2020/04/20/dynamic-generation-of-table-in-sapui5/
				* @see https://sapui5.hana.ondemand.com/#/api/sap.m.List
				*
				*/
		
				

	});

});