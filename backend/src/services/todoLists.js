/**
 * @typedef { object } TodoList
 * @property { string } _id
 * @property { string } title
 * @property { Todo[] } todos
 */

/**
 * @typedef { object } Todo
 * @property { string } _id
 * @property { string } text
 * @property { boolean } completed
 * @property { string | null } [dueDate] Date as 'YYYY-MM-DD'
 */

import { TodoLists } from '../db.js'

export const getLists = async () => TodoLists.findAsync({})

export const updateSingleList = async (_id, changes) => {
  const { affectedDocuments } = await TodoLists.updateAsync(
    { _id },
    { $set: changes },
    { returnUpdatedDocs: true },
  )

  return affectedDocuments
}
