<template>
  <div class="note-app">
    <input
      v-model="newNote"
      type="text"
      placeholder="Enter your note"
      @keyup.enter="addNote"
    />
    <button @click="addNote">Add Note</button>

    <ul>
      <li v-for="(note, index) in notes" :key="index">
        {{ note }}
        <button @click="removeNote(index)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      newNote: '',
      notes: []
    }
  },
  mounted() {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      this.notes = JSON.parse(savedNotes);
    }
  },
  methods: {
    addNote() {
      const trimmedNote = this.newNote.trim();
      if (trimmedNote) {
        this.notes.push(trimmedNote);
        this.newNote = '';
        this.saveNotes();
      }
    },
    removeNote(index) {
      this.notes.splice(index, 1);
      this.saveNotes();
    },
    saveNotes() {
      localStorage.setItem('notes', JSON.stringify(this.notes));
    }
  }
}
</script>

<style scoped>
.note-app {
  max-width: 500px;
  margin: 0 auto;
}

input {
  padding: 0.5rem;
  width: 70%;
  margin-right: 0.5rem;
}

button {
  padding: 0.5rem;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  padding: 0.5rem;
  border-bottom: 1px solid #f349a1ff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
