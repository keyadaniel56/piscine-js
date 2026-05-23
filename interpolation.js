function interpolation({ step, start, end, duration, callback }) {
  const interval = duration / step;
  const stepSize = (end - start) / step;

  function invoke(i) {
    if (i >= step) return;

    const x = i / step;
    const y = start + stepSize * i;
    callback([x, y]);

    setTimeout(() => invoke(i + 1), interval);
  }

  invoke(0);
}