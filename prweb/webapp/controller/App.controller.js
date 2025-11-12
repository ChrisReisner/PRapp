sap.ui.define([
	"com/supersoft1984/prapp/controller/BaseController",
	"sap/m/MessageToast",
	"sap/m/MessageBox",
	"sap/ui/model/json/JSONModel"
], function (BaseController,  MessageToast, MessageBox, JSONModel) {
    "use strict";

    return BaseController.extend("com.supersoft1984.prapp.controller.App"
    , {

		onInit : function () {
			var oJSONData = {
				busy : false
			};
			var oModel = new JSONModel(oJSONData);
			this.getView().setModel(oModel, "appView");


			/* from tifsm
			var oViewModel,
			fnSetAppNotBusy,
			iOriginalBusyDelay = this.getView().getBusyIndicatorDelay();

		oViewModel = new JSONModel({
			busy: true,
			delay: 0
		});
		this.setModel(oViewModel, "appView");
	

		fnSetAppNotBusy = function () {
			oViewModel.setProperty("/busy", false);
			oViewModel.setProperty("/delay", iOriginalBusyDelay);
		};
		fnSetAppNotBusy();

		// apply content density mode to root view
		this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());

*/

			
		},

		onRefresh : function () {
			var oBinding = this.byId("poodleList").getBinding("items");

			if (oBinding.hasPendingChanges()) {
				MessageBox.error(this._getText("refreshNotPossibleMessage"));
				return;
			}
			oBinding.refresh();
			MessageToast.show(this._getText("refreshSuccessMessage"));
		},

		_getText : function (sTextId, aArgs) {
			return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sTextId, aArgs);

		}
          

	});

});

