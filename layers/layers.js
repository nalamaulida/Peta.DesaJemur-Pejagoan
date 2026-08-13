var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KabupatenKebumen_2 = new ol.format.GeoJSON();
var features_KabupatenKebumen_2 = format_KabupatenKebumen_2.readFeatures(json_KabupatenKebumen_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KabupatenKebumen_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KabupatenKebumen_2.addFeatures(features_KabupatenKebumen_2);
var lyr_KabupatenKebumen_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KabupatenKebumen_2, 
                style: style_KabupatenKebumen_2,
                popuplayertitle: 'Kabupaten Kebumen',
                interactive: false,
                title: '<img src="styles/legend/KabupatenKebumen_2.png" /> Kabupaten Kebumen'
            });
var format_Bangunan_3 = new ol.format.GeoJSON();
var features_Bangunan_3 = format_Bangunan_3.readFeatures(json_Bangunan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_3.addFeatures(features_Bangunan_3);
var lyr_Bangunan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_3, 
                style: style_Bangunan_3,
                popuplayertitle: 'Bangunan',
                interactive: false,
                title: '<img src="styles/legend/Bangunan_3.png" /> Bangunan'
            });
var format_TanamanCampur_4 = new ol.format.GeoJSON();
var features_TanamanCampur_4 = format_TanamanCampur_4.readFeatures(json_TanamanCampur_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TanamanCampur_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TanamanCampur_4.addFeatures(features_TanamanCampur_4);
var lyr_TanamanCampur_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TanamanCampur_4, 
                style: style_TanamanCampur_4,
                popuplayertitle: 'Tanaman Campur',
                interactive: false,
                title: '<img src="styles/legend/TanamanCampur_4.png" /> Tanaman Campur'
            });
var format_Sawah_5 = new ol.format.GeoJSON();
var features_Sawah_5 = format_Sawah_5.readFeatures(json_Sawah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sawah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sawah_5.addFeatures(features_Sawah_5);
var lyr_Sawah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sawah_5, 
                style: style_Sawah_5,
                popuplayertitle: 'Sawah',
                interactive: false,
                title: '<img src="styles/legend/Sawah_5.png" /> Sawah'
            });
var format_Perkebunan_6 = new ol.format.GeoJSON();
var features_Perkebunan_6 = format_Perkebunan_6.readFeatures(json_Perkebunan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Perkebunan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Perkebunan_6.addFeatures(features_Perkebunan_6);
var lyr_Perkebunan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Perkebunan_6, 
                style: style_Perkebunan_6,
                popuplayertitle: 'Perkebunan',
                interactive: false,
                title: '<img src="styles/legend/Perkebunan_6.png" /> Perkebunan'
            });
var format_KawasanPermukiman_7 = new ol.format.GeoJSON();
var features_KawasanPermukiman_7 = format_KawasanPermukiman_7.readFeatures(json_KawasanPermukiman_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KawasanPermukiman_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KawasanPermukiman_7.addFeatures(features_KawasanPermukiman_7);
var lyr_KawasanPermukiman_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KawasanPermukiman_7, 
                style: style_KawasanPermukiman_7,
                popuplayertitle: 'Kawasan Permukiman',
                interactive: false,
                title: '<img src="styles/legend/KawasanPermukiman_7.png" /> Kawasan Permukiman'
            });
var format_HutanTanaman_8 = new ol.format.GeoJSON();
var features_HutanTanaman_8 = format_HutanTanaman_8.readFeatures(json_HutanTanaman_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HutanTanaman_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HutanTanaman_8.addFeatures(features_HutanTanaman_8);
var lyr_HutanTanaman_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HutanTanaman_8, 
                style: style_HutanTanaman_8,
                popuplayertitle: 'Hutan Tanaman',
                interactive: false,
                title: '<img src="styles/legend/HutanTanaman_8.png" /> Hutan Tanaman'
            });
var format_Sungai_9 = new ol.format.GeoJSON();
var features_Sungai_9 = format_Sungai_9.readFeatures(json_Sungai_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_9.addFeatures(features_Sungai_9);
var lyr_Sungai_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_9, 
                style: style_Sungai_9,
                popuplayertitle: 'Sungai',
                interactive: false,
                title: '<img src="styles/legend/Sungai_9.png" /> Sungai'
            });
var format_JaringanJalan_10 = new ol.format.GeoJSON();
var features_JaringanJalan_10 = format_JaringanJalan_10.readFeatures(json_JaringanJalan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_10.addFeatures(features_JaringanJalan_10);
var lyr_JaringanJalan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_10, 
                style: style_JaringanJalan_10,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
    title: 'Jaringan Jalan<br />\
    <img src="styles/legend/JaringanJalan_10_0.png" /> Jalan Lingkungan<br />\
    <img src="styles/legend/JaringanJalan_10_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JaringanJalan_10_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/JaringanJalan_10_3.png" /> Jalan Lokal<br />' });
var format_TitikPentingDesa_11 = new ol.format.GeoJSON();
var features_TitikPentingDesa_11 = format_TitikPentingDesa_11.readFeatures(json_TitikPentingDesa_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPentingDesa_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPentingDesa_11.addFeatures(features_TitikPentingDesa_11);
var lyr_TitikPentingDesa_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPentingDesa_11, 
                style: style_TitikPentingDesa_11,
                popuplayertitle: 'Titik Penting Desa',
                interactive: true,
    title: 'Titik Penting Desa<br />\
    <img src="styles/legend/TitikPentingDesa_11_0.png" /> Batik<br />\
    <img src="styles/legend/TitikPentingDesa_11_1.png" /> Furniture/Mebel<br />\
    <img src="styles/legend/TitikPentingDesa_11_2.png" /> Gedung Serbaguna<br />\
    <img src="styles/legend/TitikPentingDesa_11_3.png" /> Jenitri<br />\
    <img src="styles/legend/TitikPentingDesa_11_4.png" /> Kantor Desa<br />\
    <img src="styles/legend/TitikPentingDesa_11_5.png" /> Klinik Malindo Medika<br />\
    <img src="styles/legend/TitikPentingDesa_11_6.png" /> Koperasi Desa Merah Putih<br />\
    <img src="styles/legend/TitikPentingDesa_11_7.png" /> Lapangan<br />\
    <img src="styles/legend/TitikPentingDesa_11_8.png" /> Lembaga Pendidikan Agama<br />\
    <img src="styles/legend/TitikPentingDesa_11_9.png" /> Masjid Al Ikhlas<br />\
    <img src="styles/legend/TitikPentingDesa_11_10.png" /> Masjid Nurul Huda<br />\
    <img src="styles/legend/TitikPentingDesa_11_11.png" /> Masjid Nurush Sholihin<br />\
    <img src="styles/legend/TitikPentingDesa_11_12.png" /> Masjid Roudlotush Sholihin<br />\
    <img src="styles/legend/TitikPentingDesa_11_13.png" /> MI Roudlotush Sholihin<br />\
    <img src="styles/legend/TitikPentingDesa_11_14.png" /> MTs Roudlotush Sholihin<br />\
    <img src="styles/legend/TitikPentingDesa_11_15.png" /> Mushola<br />\
    <img src="styles/legend/TitikPentingDesa_11_16.png" /> PAUD/KB<br />\
    <img src="styles/legend/TitikPentingDesa_11_17.png" /> SD Negeri Jemur<br />\
    <img src="styles/legend/TitikPentingDesa_11_18.png" /> TK<br />\
    <img src="styles/legend/TitikPentingDesa_11_19.png" /> TPU<br />\
    <img src="styles/legend/TitikPentingDesa_11_20.png" /> UMKM Keripik<br />\
    <img src="styles/legend/TitikPentingDesa_11_21.png" /> Wisata Pesona Jemur Indah<br />' });
var format_BatasAdministrasiDesaJemur_12 = new ol.format.GeoJSON();
var features_BatasAdministrasiDesaJemur_12 = format_BatasAdministrasiDesaJemur_12.readFeatures(json_BatasAdministrasiDesaJemur_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiDesaJemur_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiDesaJemur_12.addFeatures(features_BatasAdministrasiDesaJemur_12);
var lyr_BatasAdministrasiDesaJemur_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiDesaJemur_12, 
                style: style_BatasAdministrasiDesaJemur_12,
                popuplayertitle: 'Batas Administrasi Desa Jemur',
                interactive: false,
                title: '<img src="styles/legend/BatasAdministrasiDesaJemur_12.png" /> Batas Administrasi Desa Jemur'
            });
var group_PenggunaanLahan = new ol.layer.Group({
                                layers: [lyr_TanamanCampur_4,lyr_Sawah_5,lyr_Perkebunan_6,lyr_KawasanPermukiman_7,lyr_HutanTanaman_8,],
                                fold: 'open',
                                title: 'Penggunaan Lahan'});

lyr_OpenStreetMap_0.setVisible(false);lyr_GoogleSatellite_1.setVisible(true);lyr_KabupatenKebumen_2.setVisible(false);lyr_Bangunan_3.setVisible(false);lyr_TanamanCampur_4.setVisible(false);lyr_Sawah_5.setVisible(false);lyr_Perkebunan_6.setVisible(false);lyr_KawasanPermukiman_7.setVisible(false);lyr_HutanTanaman_8.setVisible(false);lyr_Sungai_9.setVisible(true);lyr_JaringanJalan_10.setVisible(true);lyr_TitikPentingDesa_11.setVisible(true);lyr_BatasAdministrasiDesaJemur_12.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,lyr_KabupatenKebumen_2,lyr_Bangunan_3,group_PenggunaanLahan,lyr_Sungai_9,lyr_JaringanJalan_10,lyr_TitikPentingDesa_11,lyr_BatasAdministrasiDesaJemur_12];
lyr_KabupatenKebumen_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_Bangunan_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', });
lyr_TanamanCampur_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JNSTCP': 'JNSTCP', 'LAYER': 'LAYER', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Sawah_5.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JNSSWH': 'JNSSWH', 'TNMSWH': 'TNMSWH', 'LAYER': 'LAYER', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Perkebunan_6.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JNSKBNSMS': 'JNSKBNSMS', 'JNSKBNTHN': 'JNSKBNTHN', 'LAYER': 'LAYER', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_KawasanPermukiman_7.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'LAYER': 'LAYER', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_HutanTanaman_8.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JHTNM': 'JHTNM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Sungai_9.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ADATGL': 'ADATGL', 'DMAX': 'DMAX', 'FNGAIR': 'FNGAIR', 'JNSSNG': 'JNSSNG', 'KLSSNG': 'KLSSNG', 'LTKSGI': 'LTKSGI', 'NAMWS': 'NAMWS', 'STATUS': 'STATUS', 'UKRSGI': 'UKRSGI', 'WMAX': 'WMAX', 'DBTMXS': 'DBTMXS', 'NAMDAS': 'NAMDAS', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_JaringanJalan_10.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'ref': 'ref', 'type': 'type', 'oneway': 'oneway', 'bridge': 'bridge', 'maxspeed': 'maxspeed', });
lyr_TitikPentingDesa_11.set('fieldAliases', {'Id': 'Id', 'Nama': 'Nama', 'Keterangan': 'Keterangan', 'Foto': 'Foto', 'RW': 'RW', });
lyr_BatasAdministrasiDesaJemur_12.set('fieldAliases', {'Id': 'Id', 'Nama': 'Nama', });
lyr_KabupatenKebumen_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LUAS': 'TextEdit', });
lyr_Bangunan_3.set('fieldImages', {'osm_id': '', 'name': '', 'type': '', });
lyr_TanamanCampur_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JNSTCP': 'Range', 'LAYER': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Sawah_5.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JNSSWH': 'Range', 'TNMSWH': 'Range', 'LAYER': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Perkebunan_6.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JNSKBNSMS': 'Range', 'JNSKBNTHN': 'Range', 'LAYER': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_KawasanPermukiman_7.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'LAYER': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_HutanTanaman_8.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JHTNM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Sungai_9.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ADATGL': 'TextEdit', 'DMAX': 'TextEdit', 'FNGAIR': 'TextEdit', 'JNSSNG': 'TextEdit', 'KLSSNG': 'TextEdit', 'LTKSGI': 'TextEdit', 'NAMWS': 'TextEdit', 'STATUS': 'TextEdit', 'UKRSGI': 'TextEdit', 'WMAX': 'TextEdit', 'DBTMXS': 'TextEdit', 'NAMDAS': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_JaringanJalan_10.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'type': 'TextEdit', 'oneway': 'Range', 'bridge': 'Range', 'maxspeed': 'Range', });
lyr_TitikPentingDesa_11.set('fieldImages', {'Id': 'Range', 'Nama': 'TextEdit', 'Keterangan': 'TextEdit', 'Foto': 'ExternalResource', 'RW': 'TextEdit', });
lyr_BatasAdministrasiDesaJemur_12.set('fieldImages', {'Id': 'Range', 'Nama': 'TextEdit', });
lyr_KabupatenKebumen_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_Bangunan_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_TanamanCampur_4.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'JNSTCP': 'no label', 'LAYER': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Sawah_5.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'JNSSWH': 'no label', 'TNMSWH': 'no label', 'LAYER': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Perkebunan_6.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'JNSKBNSMS': 'no label', 'JNSKBNTHN': 'no label', 'LAYER': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_KawasanPermukiman_7.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'LAYER': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_HutanTanaman_8.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'JHTNM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Sungai_9.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ADATGL': 'no label', 'DMAX': 'no label', 'FNGAIR': 'no label', 'JNSSNG': 'no label', 'KLSSNG': 'no label', 'LTKSGI': 'no label', 'NAMWS': 'no label', 'STATUS': 'no label', 'UKRSGI': 'no label', 'WMAX': 'no label', 'DBTMXS': 'no label', 'NAMDAS': 'no label', 'SHAPE_Leng': 'no label', });
lyr_JaringanJalan_10.set('fieldLabels', {'osm_id': 'hidden field', 'name': 'hidden field', 'ref': 'hidden field', 'type': 'inline label - always visible', 'oneway': 'hidden field', 'bridge': 'hidden field', 'maxspeed': 'hidden field', });
lyr_TitikPentingDesa_11.set('fieldLabels', {'Id': 'hidden field', 'Nama': 'inline label - visible with data', 'Keterangan': 'inline label - always visible', 'Foto': 'inline label - visible with data', 'RW': 'inline label - visible with data', });
lyr_BatasAdministrasiDesaJemur_12.set('fieldLabels', {'Id': 'no label', 'Nama': 'no label', });
lyr_BatasAdministrasiDesaJemur_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});