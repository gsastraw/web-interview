const MS_PER_DAY = 24 * 60 * 60 * 1000

const toUtcMs = (iso) => {
  const [year, month, day] = iso.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export const describeDueDate = (dueDate, todayISO) => {
  if (!dueDate) return null
  const days = Math.round((toUtcMs(dueDate) - toUtcMs(todayISO)) / MS_PER_DAY)
  if (days === 0) {
    return { 
      label: 'Due today', 
      isOverdue: false 
    }
  }
  if (days > 0) {
    return { 
      label: `${days} ${days === 1 ? 'day' : 'days'} left`, 
      isOverdue: false 
    }
  }

  const overdue = -days

  return { 
    label: `${overdue} ${overdue === 1 ? 'day' : 'days'} overdue`, 
    isOverdue: true 
  }
}
