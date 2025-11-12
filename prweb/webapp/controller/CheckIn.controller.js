// @ts-nocheck
sap.ui.define([
	"com/supersoft1984/prapp/controller/BaseController",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"../model/formatter", 
	"sap/ui/core/routing/History"
], function (BaseController, JSONModel, MessageToast, Fragment, Filter, FilterOperator, formatter, History) {
	"use strict";
	return BaseController.extend("sap.m.sample.InputAssisted.C", {
		formatter: formatter,

		onInit: function () {

			var sProductsJsonPath = jQuery.sap.getModulePath("com.supersoft1984.prapp", "/data/poodle/config.json");

			var oModel = new sap.ui.model.json.JSONModel(sProductsJsonPath);
			//var oModel = new JSONModel(sap.ui.require.toUrl("com/supersoft1984/prapp/localService/poodle/sex.json"));
			// The default limit of the model is set to 100. We want to show all the entries.
			oModel.setSizeLimit(100);
			this.getView().setModel(oModel, "poodles");

			this.oPoodleModel = sap.ui.getCore().getModel("poodleModel");
			this.setModel(this.oPoodleModel, "poodleModel");
			//???
			//Verwende AJAX-Anfragen oder die `sap.ui.model.odata.v2.ODataModel`, um Daten von deinem Backend abzurufen. Hier ein einfaches Beispiel:
			var oModel = new JSONModel();
            oModel.loadData("https://api.example.com/data"); // Your REST API endpoint
            this.getView().setModel(oModel);

		},
		onValueSexHelpRequest: function (oEvent) {
			var sInputValue = oEvent.getSource().getValue(),
				oView = this.getView();

			if (!this._pValueHelpDialog) {
				this._pValueHelpDialog = Fragment.load({
					id: oView.getId(),
					name: "com.supersoft1984.prapp.view.CheckinDialog",
					controller: this
				}).then(function (oDialog) {
					oView.addDependent(oDialog);
					return oDialog;
				});
			}
		},



		onValueHelpRequest: function (oEvent) {
			var sInputValue = oEvent.getSource().getValue(),
				oView = this.getView();

			if (!this._pValueHelpDialog) {
				this._pValueHelpDialog = Fragment.load({
					id: oView.getId(),
					name: "sap.m.sample.InputAssisted.ValueHelpDialog",
					controller: this
				}).then(function (oDialog) {
					oView.addDependent(oDialog);
					return oDialog;
				});
			}
			this._pValueHelpDialog.then(function (oDialog) {
				// Create a filter for the binding
				oDialog.getBinding("items").filter([new Filter("Name", FilterOperator.Contains, sInputValue)]);
				// Open ValueHelpDialog filtered by the input's value
				oDialog.open(sInputValue);
			});
		},



		onValueSexHelpSearch: function (oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter("Name", FilterOperator.Contains, sValue);

			oEvent.getSource().getBinding("items").filter([oFilter]);
		},

		onValueHelpSexSearch: function (oEvent) {
			var sValue = oEvent.getParameter("value");
			var oFilter = new Filter("Name", FilterOperator.Contains, sValue);

			oEvent.getSource().getBinding("items").filter([oFilter]);
		},

		onValueHelpSexClose: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			oEvent.getSource().getBinding("items").filter([]);

			if (!oSelectedItem) {
				return;
			}
			this.byId("sexInput").setValue(oSelectedItem.getTitle());
		},

		onValueHelpPoodleClose: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			oEvent.getSource().getBinding("items").filter([]);

			if (!oSelectedItem) {
				return;
			}
			this.byId("PoodleNameInput").setValue(oSelectedItem.getTitle());
		},


		/**
	 * Method for validate data by POST Request
	 * @public
	 */
		validate: function () {


		},
		/**
		* Method for setting harcoded data to ticket model before POST Request
		* @public
		*/
		setPoodleModelData: function () {

			const sCategory = this.getView().byId("catInput").getSelectedIndex();
			this.oPoodleModel.setProperty("/cat", sCategory);

			const sSex = this.getView().byId("sexInput").getSelectedIndex();
			this.oPoodleModel.setProperty("/sex", sSex);


			const sAgeCat = this.getView().byId("ageInput").getSelectedIndex();
			this.oPoodleModel.setProperty("/ageCat", sAgeCat);


			const sOName = this.getView().byId("OwnerInput").getValue();
			this.oPoodleModel.setProperty("/name", sOName);


			const sName = this.getView().byId("PoodleNameInput").getValue();
			this.oPoodleModel.setProperty("/name", sName);



			/*
			var startDate = new Date();
			var endDate = new Date(startDate.getTime() + (24 * 60 * 60 * 1000));

			if (!this.oTicketModel.getProperty("/appReq")) {
				this.oTicketModel.setProperty("/appReq", false);
			}

			this.oTicketModel.setProperty("/startDateTime", startDate.toISOString());
			this.oTicketModel.setProperty("/dueDateTime", endDate.toISOString());
			this.oTicketModel.setProperty("/endDateTime", endDate.toISOString());
			this.oTicketModel.setProperty("/statusCode", "-2");
			this.oTicketModel.setProperty("/originName", "Web Portal");
			this.oTicketModel.setProperty("/originCode", "-3");
		    
			const sPriorityText = this.getView().byId('priorityObjectStatus').getText().toUpperCase();
			const sPriorityTextFormatted = this._priorityTextToEnglish(sPriorityText);
			this.oTicketModel.setProperty("/priority", sPriorityTextFormatted);
			*/
		},

		onPress: function (evt) {

			var pressedId = evt.getSource().getId();

			if (pressedId.indexOf == ("accept") != -1)
				// update data in Model 
				this.setPoodleModelData();
			this.validate();
			// save data 
			MessageToast.show(evt.getSource().getId() + " Accept Pressed");
			MessageToast.show(evt.getSource().getId() + " saved");
			if (pressedId.indexOf("reject") != -1)
				MessageToast.show(evt.getSource().getId() + " Pressed");
			onInit();
		},

		/**
				* Fetches ticket details from Backend
				* @async
				* @param {string} sServiceCallID parameter string
				* @public
				*/
		fetchServiceCallDataByID: async function (sServiceCallID) {
			this.oConfirmationUploadSet.removeAllItems();
			const oFsmCloud = sap.ui.getCore().getModel("FSMCloud");
			if (oFsmCloud) {
				await FsmToUtils.getServiceCallDetailsById(oFsmCloud, this.getView(), sServiceCallID);
				const oTicketModel = this.getView().getModel("ticketCreatedModel");
				if (oTicketModel) {
					const oTicketModelData = oTicketModel.getData();
					this.displayServiceCall(oTicketModelData);
				}
			}
		}

	});

});