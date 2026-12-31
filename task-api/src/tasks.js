// Business logic only (no web code here)
function createTaskStore() {
  const tasks = [];
  let nextId = 1;

  return {
    list() {
      return tasks;
    },
    add(title) {
      if (typeof title !== 'string' || title.trim() === '') {
        throw new Error('title is required');
      }
      const task = { id: nextId++, title: title.trim(), done: false };
      tasks.push(task);
      return task;
    }
  };
}

module.exports = { createTaskStore };
