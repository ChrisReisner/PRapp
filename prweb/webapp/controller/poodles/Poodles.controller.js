sap.ui.define([
	"com/supersoft1984/prapp/controller/BaseController",
	"sap/m/ObjectListItem",
	"sap/m/ObjectAttribute",
	'sap/ui/model/json/JSONModel',
    'sap/ui/model/Filter',
    'sap/ui/model/FilterOperator',
    'sap/ui/Device',
    'sap/m/MessageToast',
    '../../model/formatter',
    'sap/ui/core/IconPool',
    

], function (BaseController, ObjectListItem, ObjectAttribute,JSONModel, Filter, FilterOperator, Device, MessageToast, formatter, IconPool ) {
	"use strict";

	return BaseController.extend("com.supersoft1984.prapp.controller.poodles.Poodles", {

		onInit: function () {
			var sProductsJsonPath = jQuery.sap.getModulePath("com.supersoft1984.prapp", "/data/poodle/config.json");

			var oModel = new sap.ui.model.json.JSONModel(sProductsJsonPath);
			//var oModel = new JSONModel(sap.ui.require.toUrl("com/supersoft1984/prapp/localService/poodle/sex.json"));
			// The default limit of the model is set to 100. We want to show all the entries.
			 oModel.setSizeLimit(100);
						this.getView().setModel(oModel);

           //IconPool.registerFont({collectionName: 'tnt', fontFamily: 'SAP-icons-TNT', fontURI: sap.ui.require.toUrl('sap/tnt/themes/base/fonts'), lazy: true});
            // Control state model
            let oList = this.byId('list');
            let oViewModel = this._createViewModel();
            // Put down master list's original value for busy indicator delay,
            // so it can be restored later on. Busy handling on the master list is
            // taken care of by the master list itself.
            let iOriginalBusyDelay = oList.getBusyIndicatorDelay();
            this._oList = oList;
            // keeps the filter and search state
            this._oListFilterState = {
                aFilter: [],
                aSearch: []
            };
            this.setModel(oViewModel, 'masterView');

            this.oServiceCallModel = new JSONModel();
            this.getView().setModel(this.oServiceCallModel, 'Poodles');
            this.getRouter().getRoute("Poodles").attachPatternMatched(this._onObjectMatched, this);
            // Make sure, busy indication is showing immediately so there is no
            // break after the busy indication for loading the view's meta data is
            // ended (see promise 'oWhenMetadataIsLoaded' in AppController)
            oList.attachEventOnce('updateFinished', function () { // Restore original busy indicator delay for the list
                oViewModel.setProperty('/delay', iOriginalBusyDelay);
            });
        }, 
        onPopinLayoutChanged: function () {
            var oModel = new sap.ui.model.json.JSONModel(sProductsJsonPath)
	
        }
	});

});

