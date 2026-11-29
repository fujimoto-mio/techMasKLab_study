
'use strict';

const input = document.getElementById('input-todo-box');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

addButton.addEventListener('click', () => {
    const todo = input.value.trim();

    if (todo === '') {
        return;
    }

    const li = document.createElement('li');
    li.textContent = todo;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';

    deleteButton.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(deleteButton);
    todoList.appendChild(li);

    input.value = '';
});

