<template>
  <h3>To-Do ⏳</h3>

  <form @submit.prevent="addTodo" style="margin-bottom:12px;">
    <input v-model="todo.text" type="text" name="text" placeholder="Tambah todo..." />
    <button :disabled="!todo.text" type="submit" style="margin: 0 8px;">Add</button>
  </form>

  <div>
    <ul>
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id" style="margin: 8px 0; display:flex; align-items:center;">
        <template v-if="editingId === pendingTodo.id">
          <input
            v-model="editText"
            :ref="'edit-' + pendingTodo.id"
            @keyup.enter.prevent="saveEdit"
            @keyup.esc="cancelEdit"
            type="text"
            style="flex:1; margin-right:8px;"
          />
          <button @click="saveEdit" :disabled="!editText" style="margin-right:4px;">Save</button>
          <button @click="cancelEdit" style="margin-right:4px;">Cancel</button>
        </template>

        <template v-else>
          <span style="flex:1; margin-right:8px;">{{ pendingTodo.text }}</span>
          <button @click="startEdit(pendingTodo)" title="Edit" style="margin-right:4px;">✏️</button>
          <button @click="updateTodo({ ...pendingTodo, isCompleted: true})" style="margin-right:4px;">✅</button>
          <button @click="destroyTodo(pendingTodo.id)">❌</button>
        </template>
      </li>
    </ul>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  data: () => ({
    todo: {
      id: null,
      text: null,
      isCompleted: false
    },
    editingId: null,
    editText: ''
  }),
  computed: {
    ...mapState(useTodos, [
      'pendingTodos',
      'completedTodos'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'storeTodo',
      'updateTodo',
      'destroyTodo'
    ]),

    addTodo() {
      if (!this.todo.text) return;
      this.storeTodo({ text: this.todo.text });
      this.todo.text = null;
    },

    startEdit(item) {
      this.editingId = item.id;
      this.editText = item.text;
      this.$nextTick(() => {
        const refName = 'edit-' + item.id;
        const el = this.$refs[refName];
        if (el && el.focus) el.focus();
        if (Array.isArray(el) && el[0] && el[0].focus) el[0].focus();
      });
    },

    saveEdit() {
      if (this.editingId === null) return;
      const store = useTodos();
      const existing = store.todos.find(t => t.id == this.editingId);
      if (!existing) {
        this.cancelEdit();
        return;
      }
      this.updateTodo({
        id: existing.id,
        text: this.editText,
        isCompleted: !!existing.isCompleted
      });
      this.editingId = null;
      this.editText = '';
    },

    cancelEdit() {
      this.editingId = null;
      this.editText = '';
    }
  }
}
</script>