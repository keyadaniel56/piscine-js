export function throttle(fn, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;
            fn.apply(this, args);
        }
    };
}


function opThrottle(fn, delay, options = {}) {
  const leading  = options.leading  ?? true;
  const trailing = options.trailing ?? true;

  let lastCall    = 0;
  let timer       = null;
  let lastArgs    = null;
  let lastContext = null;

  function invokeTrailing() {
    timer       = null;
    lastCall    = Date.now();
    fn.apply(lastContext, lastArgs);
    lastArgs    = null;
    lastContext = null;
  }

  return function (...args) {
    const now       = Date.now();
    const remaining = delay - (now - lastCall);

    lastArgs    = args;
    lastContext = this;

    if (remaining <= 0) {
      // Outside the delay window — safe to fire on the leading edge
      if (timer) { clearTimeout(timer); timer = null; }
      lastCall = now;
      if (leading) fn.apply(this, args);
    } else if (trailing && !timer) {
      // Inside the window — schedule a trailing call for the end
      timer = setTimeout(invokeTrailing, remaining);
    }
  };
}