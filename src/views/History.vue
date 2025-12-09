<template>
  <h3>History ⏱️</h3>

  <div v-if="!historyList || historyList.length === 0" style="color: #666; margin-bottom:8px;">
    No history yet — added todos will appear here.
  </div>

  <ul v-if="historyList && historyList.length">
    <li v-for="h in historyList" :key="h.hid" style="margin:8px 0; display:flex; align-items:center;">
      <span style="flex:1;">
        {{ h.text }}
        <small style="color:#888; margin-left:8px;">{{ formatDate(h.addedAt) }}</small>
      </span>
      <button @click="restore(h.hid)" style="margin-right:8px;">Restore</button>
    </li>
  </ul>

  <div v-if="historyList && historyList.length" style="margin-top:8px;">
    <button @click="clearHistory" style="background:#f44336;color:#fff;border:none;padding:6px 10px;border-radius:4px;">Clear History</button>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  computed: {
    ...mapState(useTodos, [
      'historyList'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'restoreFromHistory',
      'clearHistory'
    ]),
    restore(hid) {
      this.restoreFromHistory(hid);
    },
    formatDate(ts) {
      if (!ts) return ''
      return new Date(ts).toLocaleString()
    }
  }
}
</script>