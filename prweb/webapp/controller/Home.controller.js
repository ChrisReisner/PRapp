sap.ui.define([
	"com/supersoft1984/prapp/controller/BaseController",
	"sap/ui/core/IconPool",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/library",
	"sap/m/library",
	"sap/base/Log",
	'sap/m/MessageToast',
	"sap/ui/core/routing/History",
	"sap/ui/core/UIComponent",
	"sap/ui/core/Fragment",
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/Text"

], function (BaseController, IconPool, JSONModel, coreLibrary, mobileLibrary, Log, MessageToast, History, UIComponent, Fragment, Dialog, Button, Text) {
	"use strict";


	// shortcut for sap.m.ButtonType
	var ButtonType = mobileLibrary.ButtonType;

	// shortcut for sap.m.DialogType
	var DialogType = mobileLibrary.DialogType

	// shortcut for sap.ui.core.ValueState
	var ValueState = coreLibrary.ValueState;

	return BaseController.extend("com.supersoft1984.prapp.controller.Home", {
		//private dialog: Dialog;


		_loadAboutModel: async function () {
			try {
				const sPath = "./model/about.json";
				const response = await fetch(sPath);
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}
				const data = await response.json();
				const oModel = new JSONModel(data);
				this.getView().setModel(oModel, "about");
				console.log("About model loaded:", oModel.getData());
			} catch (error) {
				console.error("Fehler beim Laden der About-Daten:", error);
			}
		},


		onAboutDialog: async function () {
			// Fragment laden (Modell ist bereits im onInit geladen)
			if (!this._aboutDialog) {
				this._aboutDialog = await this.loadFragment({
					name: "com.supersoft1984.prapp.view.About",
					id: this.getView().createId("aboutDialog"),
					controller: this
				});
			}
			// Modell explizit an das Fragment binden
			this._aboutDialog.bindElement("about>/");

			this._aboutDialog.open();
		},
		// @ts-ignore
		async onAboutDialogbak() {
			// Pfad zur JSON-Datei
			const sPath = "./model/about.json";

			try {
				// Daten mit fetch() laden
				const response = await fetch(sPath);
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}
				const data = await response.json();

				// Modell mit den geladenen Daten erstellen
				const oModel = new JSONModel(data);
				this.getView().setModel(oModel, "about");

				// Prüfen, ob die Daten geladen wurden
				console.log("Model data:", oModel.getData());

				// Fragment laden
				if (!this._aboutDialog) {
					this._aboutDialog = await this.loadFragment({
						name: "com.supersoft1984.prapp.view.About",
						id: this.getView().createId("aboutDialog"),
						controller: this
					});
				}

				this._aboutDialog.open();
			} catch (error) {
				console.error("Fehler beim Laden der Daten:", error);
			}
		},

		// Alternative von lechat
		// onOpenAboutDialog: function () {
		// 	if (!this._aboutDialog) {
		// 		this._aboutDialog = sap.ui.xmlfragment("de.walhall.fragment.about", "about.fragment", this);
		// 		this.getView().addDependent(this._aboutDialog);
		// 	}
		// 	this._aboutDialog.open();
		// },

		onCloseAboutDialog: function () {
			this._aboutDialog.close();
		},



		onDisplayNotFound: function () {
			//display the "notFound" target without changing the hash
			this.getRouter().getTargets().display("notFound", {
				fromTarget: "home"
			});


		},






		navToGame: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Game");
		},


		navToDetail: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Detail");
		},
		navToCheckIn: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("CheckIn");
		},
		navToPoodles: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Poodles");
		},

		navToRace: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Race");
		},
		navToResult: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Result");
		},
		navToDocs: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("Docs");
		},
		onInit: function () {
		
			//about 
			// JSON-Modell für die About-Daten laden
			var sPath = jQuery.sap.getModulePath("com.supersoft1984.prapp") + "/model/about.json";

			var sPath = "./model/about.json";

			var oModel = new JSONModel(sPath);
			this.getView().setModel(oModel, "about2");
			// Modell im onInit laden
			this._loadAboutModel();


			//var oModel2 = this.getView().getModel("about");
			// console.log("Model data in fragment:", oModel2.getData());

		},
		/**
		* generate about for Additional Infos 
		* @see https://blogs.sap.com/2020/04/20/dynamic-generation-of-table-in-sapui5/
		* @see https://sapui5.hana.ondemand.com/#/api/sap.m.List
		*
		*/

		// temporärer debugger
		onAfterRenderingbak: function () {
			const oModel = this.getView().getModel("about");
			console.log("About model in view:", oModel ? oModel.getData() : "Modell nicht gefunden");
		},

		//@deprecated 
		onAbout: function () {
			var jAboutData = new JSONModel();
			jAboutData.loadData(sap.ui.require.toUrl("com/supersoft1984/prapp/model/about.json"), " ", false);
			this.getView().setModel(jAboutData, "about");

			var jAboutData = new JSONModel();
			jAboutData.loadData(sap.ui.require.toUrl("com/supersoft1984/prapp/resources/sap-ui-version.json"), " ", false);
			//this.getView().setModel(jAboutData, "version");

			this.oInfoMessageDialog = new Dialog({
				type: DialogType.Message,
				title: "Information",
				contentWidth: "auto",
				contentHeight: "auto",
				state: ValueState.Information,
				resizable: true,
				draggable: true,
				content:
					/* new sap.m.List({
						items: {
							path: "/about>",
							template: new sap.m.StandardListItem({
								title: " {key}",
								info: "{value}"
							})
						}
					 }),
					 */
					new sap.m.List({
						items: {
							path: "about",
							template: new sap.m.StandardListItem({
								title: " about>key}",
								info: "{value}"
							})
						}
					}),
				//new Text({ text: "About :  ." }),
				//new Text({ text: "One of the keys to success is creating realistic goals that can be achieved in a reasonable amount of time." }),
				/*new Text({ text: new sap.m.List({
						items: {
							path: "version>",
							template: new sap.m.StandardListItem({
								title: " {key}",
								info: "{value}"
							})
						}
					})
				}),*/

				//new Text({ text: jAboutData }),



				beginButton: new Button({
					type: ButtonType.Emphasized,
					text: "OK",
					press: function () {
						this.oInfoMessageDialog.close();
					}.bind(this)
				})
			});



			this.oInfoMessageDialog.open();

			/* this.oInfoMessageDialog.open();
		
			
				if (!this.oResponsivePaddingDialog) {
					this.oResponsivePaddingDialog = new Dialog({
						title: "Information",
						contentWidth: "auto",
						contentHeight: "auto",
						resizable: true,
						draggable: true,
						content: new sap.m.List({
							items: {
								path: "about>/",
								template: new sap.m.StandardListItem({
									title: "{about>key}",
									info: "{about>value}"
								})
							}
						}),
						beginButton: new Button({
							type: ButtonType.Emphasized,
							text: "OK",
							press: function () {
								this.oResponsivePaddingDialog.close();
							}.bind(this)
						})
					}) 
				}else  this.oResponsivePaddingDialog.close(); */
		}

	});

});
