import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
    historyNextId: 0,
    history: []
  }),
  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    },
    historyList: (state) => {
      // newest first
      return [...state.history].reverse()
    }
  },
  actions: {
    // recordHistory: default true. If false, don't push to history (used for restore)
    storeTodo(payload, recordHistory = true) {
      const id = this.nextId++
      const todo = { id, text: payload.text, isCompleted: false }
      this.todos.push(todo)

      if (recordHistory) {
        this.history.push({
          hid: this.historyNextId++,
          text: payload.text,
          addedAt: Date.now(),
          originalTodoId: id
        })
      }
    },
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { ...this.todos[index], text: payload.text, isCompleted: payload.isCompleted }
      }
    },
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)

      if (index > -1 && index < this.todos.length) {
        this.todos.splice(index, 1)
      }
    },
    restoreFromHistory(hid) {
      const h = this.history.find(item => item.hid == hid)
      if (!h) return
      // Re-add todo but do NOT record this re-added item into history (avoid duplicate)
      this.storeTodo({ text: h.text }, false)
    },
    clearHistory() {
      this.history = []
      this.historyNextId = 0
    }
  },
})