// features/selection/model/selection-scope.js
import { isGMImage, canMoveImageToGame } from "../../images/model/image-layer.js";
var isSupport = (object) => object.kind === "zone" || object.kind === "image" && isGMImage(object.data);
function objectInSelectionWorkspace(object, layer = "game") {
  if (object.kind === "image")
    return layer === "composition" ? canMoveImageToGame(object.data) : layer === "game" && isSupport(object);
  const layers = { token: "game", card: "game", zone: "game", wall: "walls", light: "lighting", particle: "effects", shader: "effects", sound: "audio" };
  return layers[object.kind] === layer;
}
export {
  isSupport,
  objectInSelectionWorkspace
};
