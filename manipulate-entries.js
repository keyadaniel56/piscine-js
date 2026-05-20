// 1. Core Entry Functions (Fixed Callback Invocations)
export function filterEntries(object, callback) {
    return Object.fromEntries(
        Object.entries(object).filter(([k, v]) => callback([k, v]))
    );
}

export function mapEntries(object, callBack) {
    return Object.fromEntries(
        Object.entries(object).map(([k, v]) => callBack([k, v]))
    );
}

export function reduceEntries(object, callback, initialValue) {
    return Object.entries(object).reduce(
        (acc, [k, v]) => callback(acc, [k, v]), 
        initialValue
    );
}

// 2. Derived Functions
export function cartTotal(groceriesCart) {
    const db = globalThis.nutritionDB || (typeof nutritionDB !== 'undefined' ? nutritionDB : {});

    return mapEntries(groceriesCart, ([item, grams]) => {
        const itemStats = db[item] || {};
        const scale = grams / 100;
        const calculatedStats = {};
        
        for (let nutrient in itemStats) {
            let value = itemStats[nutrient] * scale;
            calculatedStats[nutrient] = Math.round(value * 10) / 10;
        }
        
        return [item, calculatedStats];
    });
}

export function totalCalories(groceriesCart) {
    const detailedCart = cartTotal(groceriesCart);
    
    return reduceEntries(detailedCart, (total, [item, stats]) => {
        let rounded = total + (stats.calories || 0);
        return Math.round(rounded * 10) / 10;
    }, 0);
}

export function lowCarbs(groceriesCart) {
    const detailedCart = cartTotal(groceriesCart);
    
    // Filters based on the actual parsed database figures matching destructuring rules
    const filteredDetailed = filterEntries(detailedCart, ([item, stats]) => {
        return stats.carbs < 50;
    });
    
    // Formats cleanly back into the raw key/grams shape
    return mapEntries(filteredDetailed, ([item, stats]) => {
        return [item, groceriesCart[item]];
    });
}
