const express = require('express')
const cors = require('cors')
const Database = require('better-sqlite3')
const path = require('path')

const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(express.json())

// Database
const dbPath = path.join(__dirname, '../todos.db')
const db = new Database(dbPath)

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    category TEXT DEFAULT '工作',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`)

// Routes
app.get('/api/todos', (req, res) => {
  const todos = db.prepare('SELECT * FROM todos ORDER BY createdAt DESC').all()
  res.json(todos)
})

app.post('/api/todos', (req, res) => {
  const { text, category } = req.body
  const stmt = db.prepare('INSERT INTO todos (text, category) VALUES (?, ?)')
  const info = stmt.run(text, category)
  const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(info.lastInsertRowid)
  res.json(newTodo)
})

app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params
  const { completed } = req.body
  db.prepare('UPDATE todos SET completed = ? WHERE id = ?').run(completed ? 1 : 0, id)
  const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id)
  res.json(todo)
})

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params
  db.prepare('DELETE FROM todos WHERE id = ?').run(id)
  res.json({ success: true })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
