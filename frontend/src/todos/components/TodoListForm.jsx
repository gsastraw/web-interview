import React, { useEffect, useRef, useState } from 'react'
import { TextField, Card, CardContent, CardActions, Button, Typography, Checkbox } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { describeDueDate } from '../dueDate'

const SAVE_DELAY_MS = 400

export const TodoListForm = ({ todoList, saveTodoList }) => {
  const [todos, setTodos] = useState(todoList.todos)
  const saveTimer = useRef()
  const pendingTodos = useRef(null)
  const todayISO = new Date().toLocaleDateString('en-CA') // canadian english formats dates as YYYY-MM-DD

  useEffect(
    () => () => {
      clearTimeout(saveTimer.current)
      if (pendingTodos.current) {
        saveTodoList(todoList._id, pendingTodos.current).catch(console.error)
      }
    },
    [saveTodoList, todoList._id],
  )

  const scheduleSave = (newTodos) => {
    setTodos(newTodos)
    pendingTodos.current = newTodos
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      pendingTodos.current = null
      saveTodoList(todoList._id, newTodos).catch(console.error)
    }, SAVE_DELAY_MS)
  }

  return (
    <Card sx={{ margin: '0 1rem' }}>
      <CardContent>
        <Typography component='h2'>{todoList.title}</Typography>
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {todos.map((todo, index) => {
            const dueInfo = todo.completed ? null : describeDueDate(todo.dueDate, todayISO)
            const isOverdue = Boolean(dueInfo?.isOverdue)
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
                  sx={{ flexGrow: 1, marginTop: '23px' }}
                  label='What to do?'
                  helperText=' '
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
                <TextField
                  sx={{ width: 160, marginTop: '23px', marginRight: '8px' }}
                  label='Due date'
                  helperText={dueInfo ? dueInfo.label : ' '}
                  FormHelperTextProps={{ sx: isOverdue ? { color: 'error.main' } : undefined }}
                  type='date'
                  InputLabelProps={{ shrink: true }}
                  value={todo.dueDate || ''}
                  InputProps={{
                    sx: isOverdue ? { '& .MuiInputBase-input': { color: 'error.main' } } : undefined,
                  }}
                  onChange={(event) => {
                    scheduleSave([
                      ...todos.slice(0, index),
                      { ...todo, dueDate: event.target.value || null },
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
                  { _id: crypto.randomUUID(), text: '', completed: false, dueDate: null },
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
