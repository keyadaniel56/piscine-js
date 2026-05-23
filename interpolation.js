function interpolation({ step, start, end, duration, callback }) {
  const interval  = duration / step;   // ms between each callback
  const stepSize  = (end - start) / step; // value increment per step

  for (let i = 0; i < step; i++) {
    setTimeout(() => {
      const x = i / step;              // progress: 0.0 → approaches 1.0
      const y = start + stepSize * i;  // interpolated value
      callback([x, y]);
    }, interval * i);
  }
}