var vg_1 = "js/choropleth_map.vg.json";
vegaEmbed("#map", vg_1).then(function(result) {
}).catch(console.error);

var vg_2 = "js/rainfall_bar.vg.json";
vegaEmbed("#bar", vg_2).then(function(result) {
}).catch(console.error);