const elems = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
  info: document.getElementById('target-info')
};

function getTargetDate(now = new Date()) {
  const year = now.getUTCFullYear();
  let target = new Date(`${year}-04-06T00:00:00-07:00`);

  if (now >= target) {
    target = new Date(`${year + 1}-04-06T00:00:00-07:00`);
  }

  return target;
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function renderCountdown() {
  const now = new Date();
  const target = getTargetDate(now);
  const diff = target.getTime() - now.getTime();

  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elems.days.textContent = String(days);
  elems.hours.textContent = pad(hours);
  elems.minutes.textContent = pad(minutes);
  elems.seconds.textContent = pad(seconds);

  const targetText = target.toLocaleString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'America/Mazatlan'
  });

  elems.info.textContent = `Objetivo: ${targetText} (hora de Mazatlán, UTC-7).`;
}

renderCountdown();
setInterval(renderCountdown, 1000);
