var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KasunguNationalParkAnimals_1 = new ol.format.GeoJSON();
var features_KasunguNationalParkAnimals_1 = format_KasunguNationalParkAnimals_1.readFeatures(json_KasunguNationalParkAnimals_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KasunguNationalParkAnimals_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KasunguNationalParkAnimals_1.addFeatures(features_KasunguNationalParkAnimals_1);
var lyr_KasunguNationalParkAnimals_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KasunguNationalParkAnimals_1, 
                style: style_KasunguNationalParkAnimals_1,
                popuplayertitle: 'Kasungu National Park Animals',
                interactive: true,
    title: 'Kasungu National Park Animals<br />\
    <img src="styles/legend/KasunguNationalParkAnimals_1_0.png" /> Elephant<br />\
    <img src="styles/legend/KasunguNationalParkAnimals_1_1.png" /> Giraffe<br />\
    <img src="styles/legend/KasunguNationalParkAnimals_1_2.png" /> Lion<br />' });
var format_Paths_2 = new ol.format.GeoJSON();
var features_Paths_2 = format_Paths_2.readFeatures(json_Paths_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Paths_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Paths_2.addFeatures(features_Paths_2);
var lyr_Paths_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Paths_2, 
                style: style_Paths_2,
                popuplayertitle: 'Paths',
                interactive: true,
    title: 'Paths<br />\
    <img src="styles/legend/Paths_2_0.png" /> E1<br />\
    <img src="styles/legend/Paths_2_1.png" /> E2<br />\
    <img src="styles/legend/Paths_2_2.png" /> G1<br />\
    <img src="styles/legend/Paths_2_3.png" /> G2<br />\
    <img src="styles/legend/Paths_2_4.png" /> L1<br />\
    <img src="styles/legend/Paths_2_5.png" /> L2<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_KasunguNationalParkAnimals_1.setVisible(true);lyr_Paths_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_KasunguNationalParkAnimals_1,lyr_Paths_2];
lyr_KasunguNationalParkAnimals_1.set('fieldAliases', {'animal_id': 'animal_id', 'species': 'species', 'longitude': 'longitude', 'latitude': 'latitude', 'park': 'park', 'date': 'date', });
lyr_Paths_2.set('fieldAliases', {'animal_id': 'animal_id', 'begin': 'begin', 'end': 'end', });
lyr_KasunguNationalParkAnimals_1.set('fieldImages', {'animal_id': 'TextEdit', 'species': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'park': 'TextEdit', 'date': 'DateTime', });
lyr_Paths_2.set('fieldImages', {'animal_id': 'TextEdit', 'begin': 'DateTime', 'end': 'DateTime', });
lyr_KasunguNationalParkAnimals_1.set('fieldLabels', {'animal_id': 'no label', 'species': 'no label', 'longitude': 'no label', 'latitude': 'no label', 'park': 'no label', 'date': 'no label', });
lyr_Paths_2.set('fieldLabels', {'animal_id': 'inline label - always visible', 'begin': 'inline label - always visible', 'end': 'inline label - always visible', });
lyr_Paths_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});