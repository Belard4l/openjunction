'use strict';

const scenarios = {
  light: { title: 'Light congestion', description: 'An example of a scene with more visible road space and greater separation between vehicles.', scores: [82, 13, 5], color: 'green', cars: 4 },
  medium: { title: 'Medium congestion', description: 'An example of a busier scene with smaller gaps between vehicles. Visual density alone does not reveal their speed.', scores: [14, 74, 12], color: 'amber', cars: 10 },
  heavy: { title: 'Heavy congestion', description: 'An example of a densely occupied roadway. A still image cannot establish whether the vehicles are moving or stopped.', scores: [5, 17, 78], color: 'coral', cars: 19 }
};
const labels = { overview: 'Overview', studio: 'Image studio', research: 'Research & methodology', resources: 'Project resources' };
const colors = ['#499775', '#cfa04e', '#c07969'];
let activeScenario = 'light';
let uploadedImage = null;

function navigate() {
  const requested = location.hash.slice(1);
  if (requested === 'main') {
    document.getElementById('main').focus();
    return;
  }
  const page = Object.hasOwn(labels, requested) ? requested : 'overview';
  document.querySelectorAll('.page').forEach(section => { section.hidden = section.id !== page; });
  document.querySelectorAll('.nav-item').forEach(link => {
    const current = link.dataset.page === page;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.getElementById('page-label').textContent = labels[page];
  document.title = `${labels[page]} — OPENJUNCTION`;
  if (requested) window.scrollTo({ top: 0, behavior: 'instant' });
}

function clearUpload() {
  if (uploadedImage) URL.revokeObjectURL(uploadedImage);
  uploadedImage = null;
  const preview = document.getElementById('uploaded-preview');
  preview.hidden = true;
  preview.removeAttribute('src');
  document.getElementById('traffic-scene').hidden = false;
  document.getElementById('image-file').value = '';
  document.getElementById('upload-message').textContent = '';
}

function drawCars(count) {
  const cars = document.getElementById('scene-cars');
  cars.replaceChildren();
  const positions = [[313,279,1],[410,322,1.2],[355,206,.62],[282,182,.48],[376,250,.85],[213,314,1.1],[443,278,.9],[318,224,.7],[390,192,.55],[280,253,.82],[255,212,.65],[463,336,1.2],[380,298,1.05],[327,341,1.3],[414,233,.75],[300,198,.55],[359,177,.45],[236,274,.88],[340,253,.85]];
  const palette = ['#d7dfd0','#c6d8c7','#cbad85','#d8ccbb','#7d9b8c'];
  for (let index = 0; index < count; index++) {
    const [x, y, scale] = positions[index];
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
    const shapes = [
      ['rect', { x:-12, y:-20, width:24, height:37, rx:5, fill:palette[index%palette.length], stroke:'#334b3e', 'stroke-width':1.4 }],
      ['rect', { x:-8, y:-12, width:16, height:10, rx:2, fill:'#6a817a' }],
      ['rect', { x:-7, y:6, width:14, height:6, rx:1, fill:'#6a817a' }]
    ];
    shapes.forEach(([tag, attrs]) => {
      const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
      group.append(element);
    });
    cars.append(group);
  }
}

function selectScenario(key) {
  if (!Object.hasOwn(scenarios, key)) return;
  clearUpload();
  activeScenario = key;
  const scenario = scenarios[key];
  document.querySelectorAll('.scene-tabs [data-scenario]').forEach(button => {
    const selected = button.dataset.scenario === key;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.getElementById('result-mode').textContent = 'Illustrative';
  const title = document.getElementById('result-class');
  const dot = document.createElement('i');
  dot.className = `dot ${scenario.color}`;
  title.replaceChildren(dot, document.createTextNode(scenario.title));
  document.getElementById('result-description').textContent = scenario.description;
  document.querySelector('.score-heading').hidden = false;
  document.getElementById('scores').hidden = false;
  document.querySelector('.interpretation-note').hidden = false;
  document.getElementById('export-report').disabled = false;
  document.getElementById('scene-label').textContent = `Illustrative scene · ${key} traffic`;
  document.getElementById('traffic-scene').setAttribute('aria-label', `Illustration of ${key} traffic`);
  const scores = document.getElementById('scores');
  scores.replaceChildren();
  ['Light', 'Medium', 'Heavy'].forEach((label, index) => {
    const row = document.createElement('div');
    row.className = 'score-row';
    const scoreLabel = document.createElement('div');
    scoreLabel.className = 'score-label';
    const name = document.createElement('span');
    name.textContent = label;
    const value = document.createElement('span');
    value.textContent = `${scenario.scores[index]}%`;
    scoreLabel.append(name, value);
    const track = document.createElement('div');
    track.className = 'score-track';
    track.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('div');
    fill.className = 'score-fill';
    fill.style.width = `${scenario.scores[index]}%`;
    fill.style.background = colors[index];
    track.append(fill);
    row.append(scoreLabel, track);
    scores.append(row);
  });
  drawCars(scenario.cars);
}

async function previewFile(file) {
  if (!file) return;
  const message = document.getElementById('upload-message');
  if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
    message.textContent = 'Please choose a JPG, PNG, or WebP image. Your current scene has been kept.';
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    message.textContent = 'This file is larger than 10 MB. Please choose a smaller image.';
    return;
  }
  const objectUrl = URL.createObjectURL(file);
  const probe = new Image();
  probe.src = objectUrl;
  try { await probe.decode(); }
  catch {
    URL.revokeObjectURL(objectUrl);
    message.textContent = 'This image could not be opened. Try another JPG, PNG, or WebP file.';
    return;
  }
  clearUpload();
  uploadedImage = objectUrl;
  const preview = document.getElementById('uploaded-preview');
  preview.src = objectUrl;
  preview.hidden = false;
  document.getElementById('traffic-scene').hidden = true;
  document.getElementById('scene-label').textContent = 'Your image · local preview only';
  document.getElementById('result-mode').textContent = 'Preview only';
  document.getElementById('result-class').textContent = 'Ready for a future model';
  document.getElementById('result-description').textContent = 'Your image is visible only in this browser. No classifier is connected, so no category or scores have been generated. Choose a sample scenario to explore the demonstration results.';
  document.querySelector('.score-heading').hidden = true;
  document.getElementById('scores').hidden = true;
  document.querySelector('.interpretation-note').hidden = true;
  document.getElementById('export-report').disabled = true;
  document.querySelectorAll('.scene-tabs button').forEach(button => { button.classList.remove('selected'); button.setAttribute('aria-pressed', 'false'); });
  message.textContent = `${file.name} · ${(file.size / 1024).toFixed(0)} KB · Previewed locally. No upload or analysis performed.`;
}

document.querySelectorAll('[data-scenario]').forEach(button => button.addEventListener('click', () => {
  selectScenario(button.dataset.scenario);
  if (button.classList.contains('map-marker')) location.hash = 'studio';
}));
document.getElementById('reset-studio').addEventListener('click', () => selectScenario('light'));
document.getElementById('image-file').addEventListener('change', event => previewFile(event.target.files[0]));
const dropZone = document.getElementById('drop-zone');
['dragenter','dragover'].forEach(type => dropZone.addEventListener(type, event => { event.preventDefault(); dropZone.classList.add('dragging'); }));
['dragleave','drop'].forEach(type => dropZone.addEventListener(type, event => { event.preventDefault(); dropZone.classList.remove('dragging'); }));
dropZone.addEventListener('drop', event => previewFile(event.dataTransfer.files[0]));
document.getElementById('export-report').addEventListener('click', () => {
  if (uploadedImage) return;
  const report = { project:'OPENJUNCTION', project_code:'A09', status:'illustrative prototype; no model inference', scenario:activeScenario, illustrative_scores:{ light:scenarios[activeScenario].scores[0]/100, medium:scenarios[activeScenario].scores[1]/100, heavy:scenarios[activeScenario].scores[2]/100 }, disclaimer:'Fixed demonstration values. Not measured results, calibrated probabilities, or an analysis of a user image.', exported_at:new Date().toISOString() };
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type:'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `openjunction-${activeScenario}-demo.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
window.addEventListener('hashchange', navigate);
window.addEventListener('beforeunload', () => { if (uploadedImage) URL.revokeObjectURL(uploadedImage); });
selectScenario('light');
navigate();
