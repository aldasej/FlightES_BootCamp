sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"flightlistrepes/test/integration/pages/FlightESList",
	"flightlistrepes/test/integration/pages/FlightESObjectPage",
	"flightlistrepes/test/integration/pages/FlightDetailsESObjectPage"
], function (JourneyRunner, FlightESList, FlightESObjectPage, FlightDetailsESObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('flightlistrepes') + '/test/flp.html#app-preview',
        pages: {
			onTheFlightESList: FlightESList,
			onTheFlightESObjectPage: FlightESObjectPage,
			onTheFlightDetailsESObjectPage: FlightDetailsESObjectPage
        },
        async: true
    });

    return runner;
});

