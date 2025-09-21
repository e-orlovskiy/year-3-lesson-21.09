import styles from './Note.module.css'

function Note({ note, children }) {
	return (
		<div key={note.id} className={styles.note}>
			{children} {/* для демонстрации (тут передаётся индекс заметки) */}
			{note.text}
		</div>
	)
}

export default Note
