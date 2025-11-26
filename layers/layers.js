var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_anogiaconfini_1 = new ol.format.GeoJSON();
var features_anogiaconfini_1 = format_anogiaconfini_1.readFeatures(json_anogiaconfini_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_anogiaconfini_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_anogiaconfini_1.addFeatures(features_anogiaconfini_1);
var lyr_anogiaconfini_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_anogiaconfini_1, 
                style: style_anogiaconfini_1,
                popuplayertitle: 'anogia confini',
                interactive: true,
                title: '<img src="styles/legend/anogiaconfini_1.png" /> anogia confini'
            });
var format_anogiabuildingbuilding_2 = new ol.format.GeoJSON();
var features_anogiabuildingbuilding_2 = format_anogiabuildingbuilding_2.readFeatures(json_anogiabuildingbuilding_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_anogiabuildingbuilding_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_anogiabuildingbuilding_2.addFeatures(features_anogiabuildingbuilding_2);
var lyr_anogiabuildingbuilding_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_anogiabuildingbuilding_2, 
                style: style_anogiabuildingbuilding_2,
                popuplayertitle: 'anogia building — building',
                interactive: true,
                title: '<img src="styles/legend/anogiabuildingbuilding_2.png" /> anogia building — building'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_anogiaconfini_1.setVisible(true);lyr_anogiabuildingbuilding_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_anogiaconfini_1,lyr_anogiabuildingbuilding_2];
lyr_anogiaconfini_1.set('fieldAliases', {'fid': 'fid', });
lyr_anogiabuildingbuilding_2.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'type': 'type', 'floor': 'floor', 'stats': 'stats', 'Roof type': 'Roof type', });
lyr_anogiaconfini_1.set('fieldImages', {'fid': 'TextEdit', });
lyr_anogiabuildingbuilding_2.set('fieldImages', {'fid': '', 'name': '', 'type': '', 'floor': '', 'stats': '', 'Roof type': '', });
lyr_anogiaconfini_1.set('fieldLabels', {'fid': 'no label', });
lyr_anogiabuildingbuilding_2.set('fieldLabels', {'fid': 'no label', 'name': 'no label', 'type': 'no label', 'floor': 'no label', 'stats': 'no label', 'Roof type': 'no label', });
lyr_anogiabuildingbuilding_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});