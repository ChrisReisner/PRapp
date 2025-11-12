sap.ui.define(['sap/ui/core/UIComponent',
				'sap/ui/core/IconPool',
				"sap/ui/Device",
				"com/supersoft1984/prapp/model/models",
				"com/supersoft1984/prapp/controller/ErrorHandler",
				"sap/base/Log",
    			//"com/basf/core/lib/basfcorelibrary/components/qrcode/Component",
			],

			/**
 * @param {typeof sap.ui.core.UIComponent} UIComponent 
 * @param {typeof sap.ui.core.IconPool} IconPool 
 * @param {typeof sap.ui.Device} Device 
 * @param {typeof com.supersoft1984.prapp.controller.ErrorHandler} ErrorHandler
 * @param {typeof sap.base.Log} Log
 */
	function(UIComponent, IconPool, Device, models, ErrorHandler,Log) {
	"use strict";

	return UIComponent.extend("com.supersoft1984.prapp.Component", {
		metadata: {	
			interfaces: [
			"sap.ui.core.IAsyncContentCreation" 
		],
			manifest: "json"
		},
		init: function () {
			// call the init function of the parent
			// Call the base component's init function
   			UIComponent.prototype.init.apply(this, arguments);

			// Enable routing
			// create the views based on the url/hash
			this.getRouter().initialize();

            // Set the device model
            this.setModel(models.createDeviceModel(), "device");



// handling of SAP Business icons
//according to  https://community.sap.com/t5/technology-blogs-by-members/usage-of-fiori-business-suite-icons-in-sapui5-application/ba-p/13457815			
			// var b = [];
			// var c = {};
			// //Fiori Theme font family and URI
			// var t = {
			// 	fontFamily: "SAP-icons-TNT",
			// 	fontURI: sap.ui.require.toUrl("sap/tnt/themes/base/fonts/")
			// };
			// //Registering to the icon pool
			// IconPool.registerFont(t);
			// b.push(IconPool.fontLoaded("SAP-icons-TNT"));
			// c["SAP-icons-TNT"] = t;
			// //SAP Business Suite Theme font family and URI
			// var B = {
			// 	fontFamily: "BusinessSuiteInAppSymbols",
			// 	fontURI: sap.ui.require.toUrl("sap/ushell/themes/base/fonts/")
			// };
			// //Registering to the icon pool
			// IconPool.registerFont(B);
			// b.push(IconPool.fontLoaded("BusinessSuiteInAppSymbols"));
			// c["BusinessSuiteInAppSymbols"] = B;
		
// according to https://me.sap.com/notes/0002879896
			//jQuery.sap.required("sap.ui.core.IconPool");

			// sap.ui.core.IconPool.registerFont({
			// fontFamily: "BusinessSuiteInAppSymbols",
			// fontURI: jQuery.sap.getModulePath("sap.ushell.themes.base.fonts")
			// });
			
			// var img = new sap.ui.core.Icon({
			// src:"sap-icon://BusinessSuiteInAppSymbols/icon face-happy"
			// });
			// img.placeAt("Tabelle");


		}

	});

});
