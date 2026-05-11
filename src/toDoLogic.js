export class Todo {
    constructor(title, description, dueDate, priority, completed = false) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = completed;
    }

    toggleStatus() {
        this.completed = !this.completed;
    }
}

export class Project {
    constructor(name) {
        this.name = name;
        this.todos = [];
    }

    addTodo(todo) {
        this.todos.push(todo);
    }

    removeTodo(index) {
        this.todos.splice(index, 1);
    }
}

export const storage = {
    save(data) {
        localStorage.setItem('odinTodoData', JSON.stringify(data));
    },
    load() {
        const data = localStorage.getItem('odinTodoData');
        if (!data) return [];
        
        const rawProjects = JSON.parse(data);
        return rawProjects.map(projObj => {
            const project = new Project(projObj.name);
            project.todos = projObj.todos.map(t => 
                new Todo(t.title, t.description, t.dueDate, t.priority, t.completed)
            );
            return project;
        });
    }
};