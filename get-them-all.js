export const getArchitects = () => {
  const architects = Array.from(document.getElementsByTagName('a'));
  const nonArchitects = Array.from(document.body.querySelectorAll('*:not(a)'));
  return [architects, nonArchitects];
};

export const getClassical = () => {
  const classical = Array.from(document.getElementsByClassName('classical'));
  const nonClassical = Array.from(document.querySelectorAll('a:not(.classical)'));
  return [classical, nonClassical];
};

export const getActive = () => {
  const active = Array.from(document.querySelectorAll('a.classical.active'));
  const nonActive = Array.from(document.querySelectorAll('a.classical:not(.active)'));
  return [active, nonActive];
};

export const getBonannoPisano = () => {
  const bonanno = document.getElementById('BonannoPisano');
  const others = Array.from(document.querySelectorAll('a.classical.active:not(#BonannoPisano)'));
  return [bonanno, others];
};
