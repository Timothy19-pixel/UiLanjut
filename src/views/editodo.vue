<template>
  <HeaderBar />
  <h3>Edit Todo ✏️</h3>

  <div style="margin: 12px 0;">
    <form @submit.prevent="save">
      <div style="margin-bottom:8px;">
        <input v-model="todo.text" type="text" placeholder="Todo text" />
      </div>
      <div style="margin-bottom:8px;">
        <label><input type="checkbox" v-model="todo.isCompleted" /> Completed</label>
      </div>
      <div>
        <button type="submit" :disabled="!todo.text" style="margin-right:8px;">Save</button>
        <button type="button" @click="remove" style="margin-right:8px;">Delete</button>
        <button type="button" @click="$router.push('/')">Cancel</button>
      </div>
    </form>
  </div>

  <FooterBar />
</template>

<script>
import { mapActions } from 'pinia';
import { useTodos } from '@/stores/todos';

import HeaderBar from '@/components/Header.vue';
import FooterBar from '@/components/Footer.vue';

export default {
  components: {
    HeaderBar,
    FooterBar,
  },
  data: () => ({
    todo: {
      id: null,
      text: '',
      isCompleted: false
    }
  }),
  created() {
    const store = useTodos();
    const id = parseInt(this.$route.params.id);
    const t = store.todos.find(item => item.id == id);
    if (t) {
      this.todo = { ...t };
    } else {
      this.$router.replace('/');
    }
  },
  methods: {
    ...mapActions(useTodos, ['updateTodo', 'destroyTodo']),
    save() {
      this.updateTodo(this.todo);
      this.$router.push('/');
    },
    remove() {
      if (confirm('Hapus todo ini?')) {
        this.destroyTodo(this.todo.id);
        this.$router.push('/');
      }
    }
  }
}
</script>