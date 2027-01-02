// features/images/model/image-layer.js
function isGMImage(image) {
  return image.empty === true || ["gm", "gm-image-layer"].includes(image.layer);
}
var GM_OPACITY = 0.3;
function canMoveImageToGame(image) {
  return image.empty !== true;
}
export {
  GM_OPACITY,
  canMoveImageToGame,
  isGMImage
};
