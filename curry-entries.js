
function defaultCurry(obj1) {
  return function(obj2) {
    return { ...obj1, ...obj2 };
  };
}

function mapCurry(fn) {
  return function(obj) {
    return Object.fromEntries(
      Object.entries(obj).map(fn)
    );
  };
}

function reduceCurry(fn) {
  return function(obj, initialValue) {
    return Object.entries(obj).reduce(fn, initialValue);
  };
}

function filterCurry(fn) {
  return function(obj) {
    return Object.fromEntries(
      Object.entries(obj).filter(fn)
    );
  };
}



function reduceScore(personnel, initialValue = 0) {
  return reduceCurry(
    (acc, [k, v]) => v.isForceUser ? acc + v.pilotingScore + v.shootingScore : acc
  )(personnel, initialValue);
}

function filterForce(personnel) {
  return filterCurry(
    ([k, v]) => v.isForceUser && v.shootingScore >= 80
  )(personnel);
}

function mapAverage(personnel) {
  return mapCurry(
    ([k, v]) => [k, { ...v, averageScore: (v.pilotingScore + v.shootingScore) / 2 }]
  )(personnel);
}