import React, { Fragment, useCallback, useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Typography,
} from '@mui/material'
import ReceiptIcon from '@mui/icons-material/Receipt'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { TodoListForm } from './TodoListForm'
import { fetchTodoLists, saveTodoList } from '../api'

const isListCompleted = (list) =>
  list.todos.length > 0 && list.todos.every((todo) => todo.completed)

const countCompleted = (list) => list.todos.filter((todo) => todo.completed).length

export const TodoLists = ({ style }) => {
  const [todoLists, setTodoLists] = useState({})
  const [activeList, setActiveList] = useState()
  const [loadError, setLoadError] = useState()

  const saveAndStore = useCallback(async (id, todos) => {
    const updated = await saveTodoList(id, todos)
    setTodoLists((previous) => ({ ...previous, [updated._id]: updated }))
  }, [])

  useEffect(() => {
    fetchTodoLists()
      .then((lists) => setTodoLists(Object.fromEntries(lists.map((list) => [list._id, list]))))
      .catch((error) => {
        console.error(error)
        setLoadError(error.message)
      })
  }, [])

  if (loadError) return <Typography color='error'>{loadError}</Typography>
  if (!Object.keys(todoLists).length) return null
  return (
    <Fragment>
      <Card style={style}>
        <CardContent>
          <Typography component='h2'>My Todo Lists</Typography>
          <List>
            {Object.keys(todoLists).map((key) => (
              <ListItemButton key={key} onClick={() => setActiveList(key)}>
                <ListItemIcon>
                  {isListCompleted(todoLists[key]) ? (
                    <CheckCircleIcon color='success' />
                  ) : (
                    <ReceiptIcon />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={todoLists[key].title}
                  secondary={`${countCompleted(todoLists[key])} / ${todoLists[key].todos.length} done`}
                />
              </ListItemButton>
            ))}
          </List>
        </CardContent>
      </Card>
      {activeList && todoLists[activeList] && (
        <TodoListForm
          key={activeList}
          todoList={todoLists[activeList]}
          saveTodoList={saveAndStore}
        />
      )}
    </Fragment>
  )
}
