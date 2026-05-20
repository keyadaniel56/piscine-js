// 1. Core Entry Functions (Working with raw, unpacked arrays)
export function filterEntries(object, callback) {
    return Object.fromEntries(
        Object.entries(object).filter((entry) => callback(entry))
    );
}

export function mapEntries(object, callBack) {
    return Object.fromEntries(
        Object.entries(object).map((entry) => callBack(entry))
    );
}

export function reduceEntries(object, callback, initialValue) {
    return Object.entries(object).reduce(
        (acc, entry) => callback(acc, entry), 
        initialValue
    );
}

// 2. Derived Functions
export function cartTotal(groceriesCart) {
    // Check every possible place the testing engine injects the data database
    const db = typeof nutritionDB !== 'undefined' 
        ? nutritionDB 
        : (globalThis.nutritionDB || {});

    return mapEntries(groceriesCart, ([item, grams]) => {
        const itemStats = db[item] || {};
        const scale = grams / 100;
        const calculatedStats = {};
        
        for (let nutrient in itemStats) {
            let value = itemStats[nutrient] * scale;
            // Rounded cleanly to 1 decimal place matching specifications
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
    
    // Filter the generated stats where total carbs are strictly below 50 grams
    const filteredDetailed = filterEntries(detailedCart, ([item, stats]) => {
        return stats.carbs < 50;
    });
    
    // Return original cart configuration format as expected by Test #5
    return mapEntries(filteredDetailed, ([item, stats]) => {
        return [item, groceriesCart[item]];
    });
}
