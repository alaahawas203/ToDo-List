// app.js - initialize
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
render(); // initial render
function render(){ 
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = t.done ? 'completed' : '';
    li.innerHTML = `
      <span>${t.text}</span>
      <span>
        <button data-action="toggle" data-index="${i}" aria-label="Toggle task ${i}">✓</button>
        <button data-action="delete" data-index="${i}" aria-label="Delete task ${i}">✕</button>
      </span>`;
    list.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const val = input.value.trim();
  if(!val) return;
  tasks.push({ text: val, done: false });
  input.value = '';
  saveTasks();
  render();
});

list.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const i = Number(btn.dataset.index);
  const action = btn.dataset.action;
  if(action === 'toggle'){ tasks[i].done = !tasks[i].done; saveTasks(); render(); }
  if(action === 'delete'){ tasks.splice(i,1); saveTasks(); render(); }
});
function saveTasks(){ localStorage.setItem('tasks', JSON.stringify(tasks)); }