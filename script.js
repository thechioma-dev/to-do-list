//SELECTORS
const addTask = document.querySelector('.btn');
const taskInput = document.getElementById('task-input');
const taskList = document.querySelector('.task-list');

let allTodos = [];

let count = 1;

const addToDo = function () {
  const todoText = taskInput.value;

  if (!todoText) return;

  const todo = {
    id: `todo-${count}`,
    text: todoText,
    completed: false,
  };

  count++;

  allTodos.push(todo);

  // console.log(allTodos);
  // console.log(todo);
  // console.log(todo.id);

  viewToDoItem(todo);
  saveToDos();
  taskInput.value = '';
};

//RENDER TODO TO DOM
const viewToDoItem = function (todo) {
  const markup = `
          <li data-id="${todo.id}" class="${todo.completed ? 'completed' : ''}">
            <div class="task-left">
              <input type="checkbox" class="check-box ${todo.completed ? 'completed' : ''}" />
              <span>${todo.text}</span>
            </div>
            <button class="delete-btn">🗑</button>
          </li>
          `;
  taskList.insertAdjacentHTML('beforeend', markup);
};

//ADD TASK
addTask.addEventListener('click', addToDo);

//SAVE TODO TO LOCAL STORAGE
const saveToDos = function () {
  localStorage.setItem('todos', JSON.stringify(allTodos));
};

const getToDos = function () {
  const storage = localStorage.getItem('todos');
  if (!storage) return;
  const parsedToDos = JSON.parse(storage);

  allTodos.length = 0;
  allTodos.push(...parsedToDos);

  parsedToDos.forEach((todo) => {
    viewToDoItem(todo);
  });
};

getToDos();

localStorage.removeItem('todos');

taskList.addEventListener('click', function (e) {
  //DELETE TODO
  if (e.target.classList.contains('delete-btn')) {
    const li = e.target.closest('li');
    console.log(li);

    const todoId = li.dataset.id;

    console.log('Deleting:', todoId);
    console.log('Before:', allTodos);

    allTodos = allTodos.filter((todo) => {
      return todo.id !== todoId;
    });

    saveToDos();
    li.remove();
  }

  //COMPLETE TODO
  if (e.target.classList.contains('check-box')) {
    const li = e.target.closest('li');
    console.log(li);

    const id = li.dataset.id;
    console.log(id);

    li.classList.toggle('completed');

    allTodos = allTodos.map((todo) => {
      if (todo.id === id) {
        todo.completed = !todo.completed;
      }
      return todo;
    });

    saveToDos();
  }
});
