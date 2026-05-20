export function filterEntries(object, callback) {
    const entries = Object.entries(object); 
    const filtered = entries.filter(([k, v]) => callback([k, v])); 
    return Object.fromEntries(filtered);    
}


export function mapEntries(object, callBack){
    const entries = Object.entries(object); 
    const mapped = entries.map(([k, v]) => callBack([k, v]));
    return Object.fromEntries(mapped);     
}

export function reduceEntries(object, callback, initialValue) {
    const entries = Object.entries(object); 
    return entries.reduce((acc, [k, v]) => callback(acc, [k, v]), initialValue);
}


export function cartTotal(groceriesCart) {
   
    const db = typeof nutritionDB !== 'undefined' ? nutritionDB : globalThis.nutritionDB;

    return mapEntries(groceriesCart, ([item, grams]) => {
        const itemStats = db ? db[item] : {}; 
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
        let rounded = total + stats.calories;
        return Math.round(rounded * 10) / 10;
    }, 0);
}


export function lowCarbs(groceriesCart) {
    const detailedCart = cartTotal(groceriesCart);
    const filteredDetailed = filterEntries(detailedCart, ([item, stats]) => stats.carbs < 50);
    return mapEntries(filteredDetailed, ([item, stats]) => [item, groceriesCart[item]]);
}
