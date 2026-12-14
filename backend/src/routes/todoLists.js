import { Router } from 'express'
import { getLists, updateSingleList } from '../services/todoLists.js'

export const todoListsRouter = Router()

const isValidTodo = (todo) => typeof todo?.text === 'string' && typeof todo?.completed === 'boolean'

todoListsRouter.get('/', async (req, res, next) => {
  try {
    const lists = await getLists()
    res.send(lists)
  } catch (error) {
    next(error)
  }
})

todoListsRouter.patch('/:id', async (req, res, next) => {
  try {
    const { title, todos } = req.body

    if (title === undefined && todos === undefined) {
      return res.status(400).send({ error: 'title or todos is required' })
    }
    if (title !== undefined && typeof title !== 'string') {
      return res.status(400).send({ error: 'title must be a string' })
    }
    if (todos !== undefined && !(Array.isArray(todos) && todos.every(isValidTodo))) {
      return res.status(400).send({ error: 'todos must be an array of { text, completed }' })
    }

    const changes = {}
    if (title !== undefined) changes.title = title
    if (todos !== undefined) changes.todos = todos

    const updated = await updateSingleList(req.params.id, changes)
    if (!updated) {
      return res.sendStatus(404)
    }

    res.send(updated)
  } catch (error) {
    next(error)
  }
})
