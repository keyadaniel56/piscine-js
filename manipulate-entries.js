// Core utility functions

function filterEntries(object, callback) {
  return Object.fromEntries(
    Object.entries(object).filter(callback)
  );
}

function mapEntries(object, callback) {
  return Object.fromEntries(
    Object.entries(object).map(callback)
  );
}

function reduceEntries(object, callback, initialValue) {
  return Object.entries(object).reduce(callback, initialValue);
}

// Derived functions

function totalCalories(cart, db = nutritionDB) {
  return reduceEntries(cart, (acc, [item, grams]) => {
    return acc + (db[item].calories * grams) / 100;
  }, 0);
}

function lowCarbs(cart, db = nutritionDB) {
  return filterEntries(cart, ([item, grams]) => {
    return (db[item].carbs * grams) / 100 < 50;
  });
}

function cartTotal(cart, db = nutritionDB) {
  return mapEntries(cart, ([item, grams]) => {
    const nutrition = db[item];
    const scaled = mapEntries(nutrition, ([nutrient, per100g]) => {
      return [nutrient, Math.round((per100g * grams) / 100 * 10) / 10];
    });
    return [item, scaled];
  });
}