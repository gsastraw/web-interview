import path from 'node:path'
import Datastore from '@seald-io/nedb'

export const UserMessages = new Datastore({
  filename: path.join(import.meta.dirname, '../db/UserMessages.db'),
})

export const TodoLists = new Datastore({
  filename: path.join(import.meta.dirname, '../db/TodoLists.db'),
})

await UserMessages.loadDatabaseAsync()
await TodoLists.loadDatabaseAsync()

async function seedGreeting() {
  const greeting = await UserMessages.findOneAsync({ key: 'greeting' })
  if (greeting) return
  await UserMessages.insertAsync({ key: 'greeting', value: 'Hello World!' })
}

async function seedTodoLists() {
  const existing = await TodoLists.findOneAsync({})
  if (existing) return

  await TodoLists.insertAsync([
    {
      title: 'First List',
      todos: [{ _id: 't1', text: 'First todo of first list!', completed: false }],
    },
    {
      title: 'Second List',
      todos: [{ _id: 't2', text: 'First todo of second list!', completed: false }],
    },
  ])
}

await seedGreeting()
await seedTodoLists()
