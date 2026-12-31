// UNIT TESTS: check the business logic alone
const { createTaskStore } = require('../src/tasks');

describe('task store', () => {
  test('starts empty', () => {
    expect(createTaskStore().list()).toEqual([]);
  });

  test('adds a task and trims the title', () => {
    const store = createTaskStore();
    expect(store.add('  Study  ')).toEqual({ id: 1, title: 'Study', done: false });
    expect(store.list()).toHaveLength(1);
  });

  test('rejects an empty title', () => {
    expect(() => createTaskStore().add('   ')).toThrow('title is required');
  });
});
