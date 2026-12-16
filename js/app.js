// Workshop sample: tasks are stored in browser memory and reset on refresh.
const tasks = [
  { id: 1, title: 'Create GitHub repository', completed: true, owner: 'Trainer' },
  { id: 2, title: 'Clone repository locally', completed: false, owner: 'Team' },
  { id: 3, title: 'Create feature branch', completed: false, owner: 'Team' },
  { id: 4, title: 'Submit first pull request', completed: false, owner: 'Team' }
];
let filter = 'all';
const list = document.getElementById('task-list');
function render() {
  list.replaceChildren();
  tasks.filter(t => filter === 'all' || (filter === 'done' ? t.completed : !t.completed)).forEach(task => {
    const li = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox'; check.checked = task.completed; check.setAttribute('aria-label', `Complete ${task.title}`);
    check.addEventListener('change', () => { task.completed = check.checked; render(); });
    const title = document.createElement('span'); title.textContent = task.title;
    if (task.completed) title.className = 'completed';
    const owner = document.createElement('span'); owner.className = 'owner'; owner.textContent = task.owner;
    li.append(check, title, owner); list.append(li);
  });
  document.getElementById('task-count').textContent = `${tasks.filter(t => t.completed).length} of ${tasks.length} tasks completed`;
}
document.getElementById('task-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('task-name'); const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Math.max(0, ...tasks.map(t => t.id)) + 1, title, completed: false, owner: 'You' });
  input.value = ''; render();
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('selected', b === button));
  render();
}));
render();
