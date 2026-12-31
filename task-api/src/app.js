const express = require('express');
const { createTaskStore } = require('./tasks');

// Change this text during your live demo
const MESSAGE = 'Welcome to my Task API - version 1';

function createApp() {
  const app = express();
  const store = createTaskStore();
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({ message: MESSAGE });
  });

  // Health check used by the pipeline and by Render
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', version: process.env.APP_VERSION || 'local' });
  });

  app.get('/api/tasks', (req, res) => {
    res.json(store.list());
  });

  app.post('/api/tasks', (req, res) => {
    try {
      res.status(201).json(store.add(req.body?.title));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return app;
}

module.exports = { createApp };
