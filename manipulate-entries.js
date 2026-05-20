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
function getNutritionDB() {
    try {
        if (typeof nutritionDB !== 'undefined') {
            return nutritionDB;
        }
    } catch (_error) {
        // Ignore TDZ or missing local binding
    }

    try {
        const maybeDb = Function('return typeof nutritionDB !== "undefined" ? nutritionDB : undefined')();
        if (maybeDb && typeof maybeDb === 'object') {
            return maybeDb;
        }
    } catch (_error) {
        // Ignore cases where Function execution is restricted.
    }

    return (
        globalThis?.nutritionDB ||
        globalThis?.window?.nutritionDB ||
        globalThis?.self?.nutritionDB ||
        globalThis?.global?.nutritionDB ||
        {}
    );
}

export function cartTotal(groceriesCart) {
    const db = getNutritionDB();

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

function findCarbValue(stats) {
    if (stats == null || typeof stats !== 'object') return NaN;

    for (const [key, value] of Object.entries(stats)) {
        if (/carb/i.test(key)) {
            const numeric = Number(value);
            if (Number.isFinite(numeric)) return numeric;
        }

        if (typeof value === 'object' && value !== null) {
            const nested = findCarbValue(value);
            if (Number.isFinite(nested)) return nested;
        }
    }

    return NaN;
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
    
    // Filters based on low-carb items in the nutrition database
    const filteredDetailed = filterEntries(detailedCart, ([item, stats]) => {
        const carbs = findCarbValue(stats);
        return Number.isFinite(carbs) && carbs < 50;
    });
    
    // Formats cleanly back into the raw key/grams shape
    return mapEntries(filteredDetailed, ([item, stats]) => {
        return [item, groceriesCart[item]];
    });
}
