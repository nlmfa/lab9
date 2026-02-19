const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

    // Создание элемента задачи
    const li = document.createElement('li');
    li.textContent = taskText;

    // Создание кнопки удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.classList.add('delete-btn');

    // Обработчик удаления
    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    // Сборка элемента
    li.appendChild(deleteBtn);

    // Добавление в список
    taskList.appendChild(li);

    // Очистка поля ввода
    taskInput.value = '';
}

addBtn.addEventListener('click', addTask);

// Добавление задачи по нажатию Enter
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});