const formatter = new Intl.RelativeTimeFormat('nl', { numeric: 'auto' });
const items = document.getElementsByTagName('details');

const now = new Date();
const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

for (const item of items) {
  // Compare calendar days, so a video from yesterday evening reads "gisteren".
  const match = item.children[0].textContent.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    continue;
  }
  const day = Date.UTC(match[1], match[2] - 1, match[3]);
  const days = Math.round((day - today) / 86400000); // 1 day in ms (24 * 60 * 60 * 1000)

  item.children[0].innerHTML += ' <small><em>(' + formatter.format(days, 'day') + ')</em></small>';

  item.addEventListener('toggle', function(event) {
    if (item.open) {
      const video = item.querySelector('video');
      video.setAttribute('preload','metadata');
    }
  });
}
