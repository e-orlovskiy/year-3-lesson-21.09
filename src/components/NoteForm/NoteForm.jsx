import { useRef } from 'react'
import styles from './NoteForm.module.css'

function NoteForm({ onAddNote }) {
	const inputRef = useRef()

	const handleSubmit = e => {
		e.preventDefault()
		const enteredValue = inputRef.current.value

		if (enteredValue.trim()) {
			onAddNote(enteredValue)
			inputRef.current.value = ''
		} else {
			alert('Please enter a valid note')
			inputRef.current.focus()
		}
	}

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<input ref={inputRef} type='text' />
			<button type='submit'>+</button>
		</form>
	)
}

export default NoteForm
