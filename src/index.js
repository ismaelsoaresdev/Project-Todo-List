import './style.css';
import { Todo, Project, storage } from './toDoLogic.js';

let projects = [];
let currentProject = null;

const projectContainer = document.getElementById('projects-container');
const todoModal = document.getElementById('todo-modal');
const todoForm = document.getElementById('todoForm');
const newProjectBtn = document.getElementById('new-project-btn');

function renderApp() {
    projectContainer.innerHTML = '';
    projects.forEach((project, pIndex) => {
        const projectDiv = document.createElement('div');
        projectDiv.classList.add('project-card');

        projectDiv.innerHTML = `
            <div class="project-header">
                <h2>${project.name}</h2>
                <div class="project-controls">
                    <button class="add-t-btn" data-pindex="${pIndex}">+ Task</button>
                    <button class="del-p-btn" data-pindex="${pIndex}">Delete</button>
                </div>
            </div>
            <div class="tasks-list"></div>
        `;

        const tasksList = projectDiv.querySelector('.tasks-list');
        project.todos.forEach((todo, tIndex) => {
            const todoItem = document.createElement('div');
            todoItem.classList.add('todo-item', `prio-${todo.priority}`);
            if (todo.completed) todoItem.classList.add('completed');

            todoItem.innerHTML = `
                <details>
                    <summary>
                        <div class="todo-main">
                            <input type="checkbox" ${todo.completed ? 'checked' : ''} class="status-check">
                            <span class="t-title">${todo.title}</span>
                            <span class="t-date">${todo.dueDate}</span>
                        </div>
                    </summary>
                    <div class="todo-extra">
                        <p>${todo.description || 'No description provided.'}</p>
                        <button class="del-t-btn" data-pindex="${pIndex}" data-tindex="${tIndex}">Remove</button>
                    </div>
                </details>
            `;

            todoItem.querySelector('.status-check').addEventListener('change', () => {
                todo.toggleStatus();
                storage.save(projects);
                renderApp();
            });

            todoItem.querySelector('.del-t-btn').addEventListener('click', (e) => {
                const pi = e.target.dataset.pindex;
                const ti = e.target.dataset.tindex;
                projects[pi].removeTodo(ti);
                storage.save(projects);
                renderApp();
            });

            tasksList.appendChild(todoItem);
        });

        projectDiv.querySelector('.add-t-btn').addEventListener('click', () => {
            currentProject = project;
            todoModal.showModal();
        });

        projectDiv.querySelector('.del-p-btn').addEventListener('click', () => {
            projects.splice(pIndex, 1);
            storage.save(projects);
            renderApp();
        });

        projectContainer.appendChild(projectDiv);
    });
}

newProjectBtn.addEventListener('click', () => {
    const name = prompt("Enter project name:");
    if (name) {
        projects.push(new Project(name));
        storage.save(projects);
        renderApp();
    }
});

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('t-title').value;
    const desc = document.getElementById('t-desc').value;
    const date = document.getElementById('t-date').value;
    const prio = document.getElementById('t-prio').value;

    currentProject.addTodo(new Todo(title, desc, date, prio));
    storage.save(projects);
    todoForm.reset();
    todoModal.close();
    renderApp();
});

function init() {
    projects = storage.load();
    if (projects.length === 0) {
        projects.push(new Project("Default Project"));
    }
    renderApp();
}

init();