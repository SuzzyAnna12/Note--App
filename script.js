let notes = [];

// Load notes from localStorage on page load
function loadNotes() {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
        displayNotes();
    }
}

// Save notes to localStorage
function saveToStorage() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Add a new note
function addNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();

    if (title || content) {
        const note = {
            id: Date.now(),
            title: title || 'Untitled',
            content: content,
            date: new Date().toLocaleDateString()
        };

        notes.unshift(note);
        saveToStorage();
        displayNotes();

        // Clear inputs
        document.getElementById('noteTitle').value = '';
        document.getElementById('noteContent').value = '';
    }
}

// Display all notes
function displayNotes() {
    const container = document.getElementById('notesContainer');
    
    if (notes.length === 0) {
        container.innerHTML = '<div class="empty-state">No notes yet. Create your first note above!</div>';
        return;
    }

    container.innerHTML = notes.map(note => `
        <div class="note" id="note-${note.id}">
            <div class="note-header">
                <div class="note-title">${escapeHtml(note.title)}</div>
                <div class="note-actions">
                    <button class="edit-btn" onclick="editNote(${note.id})">✏️</button>
                    <button class="delete-btn" onclick="deleteNote(${note.id})">🗑️</button>
                </div>
            </div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            <div class="note-date">${note.date}</div>
        </div>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Delete a note
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    saveToStorage();
    displayNotes();
}

// Edit a note
function editNote(id) {
    const note = notes.find(n => n.id === id);
    const noteElement = document.getElementById(`note-${id}`);

    noteElement.innerHTML = `
        <div class="edit-form">
            <input type="text" id="editTitle-${id}" value="${escapeHtml(note.title)}">
            <textarea id="editContent-${id}">${escapeHtml(note.content)}</textarea>
            <div class="edit-actions">
                <button class="save-btn" onclick="saveEdit(${id})">Save</button>
                <button class="cancel-btn" onclick="displayNotes()">Cancel</button>
            </div>
        </div>
    `;
}

// Save edited note
function saveEdit(id) {
    const title = document.getElementById(`editTitle-${id}`).value.trim();
    const content = document.getElementById(`editContent-${id}`).value.trim();

    const noteIndex = notes.findIndex(n => n.id === id);
    if (noteIndex !== -1) {
        notes[noteIndex].title = title || 'Untitled';
        notes[noteIndex].content = content;
        saveToStorage();
        displayNotes();
    }
}

// Load notes when page loads
loadNotes();