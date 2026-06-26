function updateRemaining() {
  let tasks = document.querySelectorAll('#taskList li');
  let done = document.querySelectorAll('#taskList li.done');
  let remaining = tasks.length - done.length;
  document.getElementById('remaining').textContent = remaining + ' tasks remaining';
}

function addTask() {
  let input = document.getElementById('taskInput');
  let taskText = input.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  let ul = document.getElementById('taskList');

  let li = document.createElement('li');
  li.innerHTML = `
    <span onclick="toggleDone(this)">${taskText}</span>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
  `;

  ul.appendChild(li);
  input.value = '';
  updateRemaining();
}

function toggleDone(span) {
  let li = span.parentElement;
  li.classList.toggle('done');
  updateRemaining();
}

function deleteTask(button) {
  let li = button.parentElement;
  li.remove();
  updateRemaining();
}

function clearAll() {
  let ul = document.getElementById('taskList');
  ul.innerHTML = '';
  updateRemaining();
}

// Enter key press support
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  });
});