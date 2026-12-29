import { isWithinGeoDistance, isWithinEqualGeoDistance, isOverEqualGeoDistance, isOverGeoDistance, isSameGeoDistance } from "./index.js";
export function matchesFilterValueEntry(value, operator, expected) {
  if (
    [
      "$geoDistance",
      "geoDistance",
      "$geoWithinDistance",
      "geoWithinDistance",
    ].includes(operator)
  ) {
    return isWithinGeoDistance(value, expected);
  }
  if (
    ["$geoWithinEqualDistance", "geoWithinEqualDistance"].includes(operator)
  ) {
    return isWithinEqualGeoDistance(value, expected);
  }
  if (["$geoOverEqualDistance", "geoOverEqualDistance"].includes(operator)) {
    return isOverEqualGeoDistance(value, expected);
  }
  if (["$geoOverDistance", "geoOverDistance"].includes(operator)) {
    return isOverGeoDistance(value, expected);
  }
  if (["$geoSameDistance", "geoSameDistance"].includes(operator)) {
    return isSameGeoDistance(value, expected);
  }
  return undefined;
}
