const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return alert('Please enter a task.');

  const li = document.createElement('li');

  li.textContent = taskText;

  // Toggle done on click
  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });

  // Create delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('delete-btn');

  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent toggle when deleting
    li.remove();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
}
