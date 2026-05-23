function interpolation({ step, start, end, duration, callback }) {
  const interval  = duration / step;
  const xStep     = (end - start) / step;

  function invoke(i) {
    if (i >= step) return;

    setTimeout(() => {
      const x = start + i * xStep;
      const y = (i + 1) * interval;
      callback([x, y]);
      invoke(i + 1);
    }, interval);
  }

  invoke(0);
}