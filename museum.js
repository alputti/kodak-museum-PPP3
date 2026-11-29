const exhibits = ['culture', 'ethics', 'change', 'advice', 'team'];
const titles = ['The Film Counter', 'The Boardroom Drawer', 'The Darkroom', 'The Gift Shop', 'Behind the Exhibit'];
const lobby = document.getElementById('lobby');
const tour = document.getElementById('tour');
const progress = document.getElementById('progress');
const previous = document.getElementById('prev');
const next = document.getElementById('next');

const stops = exhibits.map((exhibit, index) => {
  const link = document.createElement('a');
  link.href = '#' + exhibit;
  link.textContent = index + 1;
  link.setAttribute('aria-label', titles[index]);
  progress.append(link);
  return link;
});

function showExhibit(moveFocus) {
  const index = exhibits.indexOf(location.hash.slice(1));
  const onTour = index >= 0;
  lobby.hidden = onTour;
  tour.hidden = !onTour;

  exhibits.forEach((exhibit, stopIndex) => {
    document.getElementById(exhibit).hidden = stopIndex !== index;
    const link = stops[stopIndex];
    if (stopIndex === index) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });

  if (onTour) {
    previous.href = '#' + (exhibits[index - 1] ?? 'lobby');
    previous.textContent = index === 0 ? '← Museum lobby' : '← Previous exhibit';
    next.href = '#' + (exhibits[index + 1] ?? 'lobby');
    next.textContent = index === exhibits.length - 1 ? 'Finish tour →' : titles[index + 1] + ' →';
  }

  if (moveFocus) {
    const active = document.getElementById(exhibits[index] ?? 'lobby');
    active.querySelector('h1').focus({preventScroll: true});
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', () => showExhibit(true));
showExhibit(false);
