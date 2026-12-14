import React, { useState } from 'react'
import { TextField, Card, CardContent, CardActions, Button, Typography, Checkbox } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'

export const TodoListForm = ({ todoList, saveTodoList }) => {
  const [todos, setTodos] = useState(todoList.todos)
  const [saveTimer, setSaveTimer] = useState()
  const DEFAULT_SAVE_TIME = 400

  const scheduleSave = (newTodos) => {
    setTodos(newTodos)
    clearTimeout(saveTimer)
    setSaveTimer(setTimeout(() => {
      saveTodoList(todoList._id, newTodos).catch(console.error)
    }, DEFAULT_SAVE_TIME))
  }

  return (
    <Card sx={{ margin: '0 1rem' }}>
      <CardContent>
        <Typography component='h2'>{todoList.title}</Typography>
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {todos.map((todo, index) => {
            return (
              <div key={todo._id} style={{ display: 'flex', alignItems: 'center' }}>
                <Typography sx={{ margin: '8px' }} variant='h6'>
                  {index + 1}
                </Typography>
                <Checkbox
                  checked={todo.completed}
                  onChange={(event) => {
                    scheduleSave([
                      ...todos.slice(0, index),
                      { ...todo, completed: event.target.checked },
                      ...todos.slice(index + 1),
                    ])
                  }}
                />
                <TextField
                  sx={{ flexGrow: 1, marginTop: '1rem' }}
                  label='What to do?'
                  value={todo.text}
                  InputProps={{
                    sx: todo.completed
                      ? { textDecoration: 'line-through', color: 'text.secondary' }
                      : undefined,
                  }}
                  onChange={(event) => {
                    scheduleSave([
                      ...todos.slice(0, index),
                      { ...todo, text: event.target.value },
                      ...todos.slice(index + 1),
                    ])
                  }}
                />
                <Button
                  sx={{ margin: '8px' }}
                  size='small'
                  color='secondary'
                  onClick={() => {
                    scheduleSave([
                      ...todos.slice(0, index),
                      ...todos.slice(index + 1),
                    ])
                  }}
                >
                  <DeleteIcon />
                </Button>
              </div>
            )
          })}
          <CardActions>
            <Button
              type='button'
              color='primary'
              onClick={() => {
                scheduleSave([
                  ...todos,
                  { _id: crypto.randomUUID(), text: '', completed: false },
                ])
              }}
            >
              Add Todo <AddIcon />
            </Button>
          </CardActions>
        </div>
      </CardContent>
    </Card>
  )
}
