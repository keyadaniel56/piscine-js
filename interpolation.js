function interpolation({ step, start, end, duration, callback }) {
  const interval  = duration / step;
  const increment = (end - start) / step * duration;

  function invoke(i) {
    if (i >= step) return;

    setTimeout(() => {
      const x = i / step;
      const y = start + increment * (i + 1);
      callback([x, y]);
      invoke(i + 1);
    }, interval);
  }

  invoke(0);
}