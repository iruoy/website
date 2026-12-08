const formatter = new Intl.RelativeTimeFormat('nl', { numeric: 'auto' });
const items = document.getElementsByTagName('details');

const now = new Date();
const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

for (const item of items) {
  const summary = item.querySelector('summary');
  // Compare calendar days, so a video from yesterday evening reads "gisteren".
  const match = summary.textContent.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    continue;
  }
  const day = Date.UTC(match[1], match[2] - 1, match[3]);
  const days = Math.round((day - today) / 86400000); // 1 day in ms (24 * 60 * 60 * 1000)

  const small = document.createElement('small');
  small.appendChild(document.createElement('em')).textContent = '(' + formatter.format(days, 'day') + ')';
  summary.append(' ', small);

  item.addEventListener('toggle', function() {
    item.querySelector('video').setAttribute('preload', 'metadata');
  }, { once: true });
}
