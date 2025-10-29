sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'flightlistrepes',
            componentId: 'FlightDetailsESObjectPage',
            contextPath: '/FlightES/_FlightDetailsES'
        },
        CustomPageDefinitions
    );
});