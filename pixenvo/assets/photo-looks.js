// Native adjustment recipes. Keep this library separate from the compiled editor.
const curve = (...points) => ({
  id: 'curves', params: {curve: points.map(([x,y]) => ({x,y}))}
});
const balance = (range, cr, mg, yb) => ({
  id: 'colorBalance', params: {range, cr, mg, yb}
});
const color = (vibrance, saturation) => ({id:'vibrance', params:{vibrance, saturation}});
const look = (name, tip, ...steps) => ({name, tip, category:'Featured looks', steps});

export const looks = [
  look('Doha Pearl', 'Waterfronts and architecture · cool shadows, warm stone',
    curve([0,6],[52,46],[128,125],[195,201],[255,251]), balance(0,-6,1,7), color(13,-3)),
  look('Soft Skin', 'Portraits in window light · gentle contrast and warmth',
    curve([0,5],[65,71],[155,164],[220,222],[255,250]), balance(1,4,0,-4), color(5,-6)),
  look('Studio White', 'Product shots · clean whites and defined edges',
    curve([0,0],[48,43],[148,155],[232,239],[255,255]), color(6,-5)),
  look('Dune Light', 'Desert and late afternoon · amber highlights and muted blues',
    curve([0,9],[59,54],[156,163],[255,248]), balance(2,9,1,-11), color(6,-8)),
  look('Blue Hour', 'City lights · cooler blacks and luminous signs',
    curve([0,4],[68,55],[169,167],[222,230],[255,253]), balance(0,-8,0,14), color(19,-4)),
  look('Evergreen', 'Landscapes · rich foliage and open shadows',
    curve([0,3],[54,59],[140,143],[220,215],[255,247]), balance(1,-4,5,1), color(22,-5)),
  look('Cafe Film', 'Interiors and food · softened blacks and warm midtones',
    curve([0,17],[53,52],[142,150],[220,216],[255,242]), balance(1,8,-2,-7), color(4,-13)),
  look('Silver Print', 'Street photography · monochrome with a soft highlight roll-off',
    {id:'blackWhite',params:{reds:36,greens:46,blues:18,tint:0}},
    curve([0,8],[60,46],[134,139],[204,218],[255,246]))
];
