<template>
  <div class="note-app">
    <input
      v-model="newNote"
      type="text"
      placeholder="Enter your note"
      @keyup.enter="addNote"
    />
    <button @click="addNote">Add Note</button></br>
    <button class="export" @click="exportNotes">Export Notes</button>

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
    },
    exportNotes() {
      const blob = new Blob([this.notes.join('\n')], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'my_notes.txt';
      a.click();

      URL.revokeObjectURL(url);
    }
  }
}
</script>

<style scoped>
.note-app {
  max-width: 500px;
  margin: 0 auto;
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

input {
  padding: 0.75rem;
  width: 70%;
  margin-right: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}

button {
  padding: 0.75rem 1.25rem;
  border: none;
  background-color: #f7730fff;
  color: white;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
  margin-right: 0.5rem;
}

button:hover {
  background-color: #45a049;
}


button.export {
  background-color: #2196F3;
}

button.export:hover {
  background-color: #1976D2;
}

ul {
  list-style-type: none;
  padding: 0;
  margin-top: 1rem;
}

li {
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background-color: #e3f2fd;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

li button {
  background-color: #25d4efff;
}

li button:hover {
  background-color: #e53935;
}
</style>
