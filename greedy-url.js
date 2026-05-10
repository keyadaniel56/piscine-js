export function getURL(dataSet) {
    return dataSet.match(/https?:\/\/\S+/g) || []
}

export function greedyQuery(dataSet) {
    return getURL(dataSet).filter(url => {
        const params = url.match(/[^&?]+=[^&]*/g) || []
        return params.length >= 3
    })
}

export function notSoGreedy(dataSet) {
    return getURL(dataSet).filter(url => {
        const params = url.match(/[^&?]+=[^&]*/g) || []
        return params.length >= 2 && params.length <= 3
    })
}