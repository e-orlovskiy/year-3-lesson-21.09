import NoteForm from '../components/NoteForm/NoteForm'
import Notes from '../components/Notes/Notes.jsx'
import ThemeToggle from '../components/ThemeToggle/ThemeToggle.jsx'
import useNotes from '../hooks/useNotes.js'
import styles from './MainLayout.module.css'

function MainLayout() {
	const { notes, addNote, deleteNote } = useNotes()

	return (
		<div className={styles.container}>
			<ThemeToggle />
			<div className={styles.header}>
				<h2>Notes App</h2>
			</div>
			<Notes notes={notes} onDeleteNote={deleteNote} />
			<NoteForm onAddNote={addNote} />
		</div>
	)
}

export default MainLayout
