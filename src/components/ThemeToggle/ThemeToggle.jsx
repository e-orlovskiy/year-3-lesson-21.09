import { useTheme } from '../../context/theme/useTheme'

function ThemeToggle() {
	const { isDarkMode, toggleTheme } = useTheme()

	return (
		<button onClick={toggleTheme}>
			Переключить на {isDarkMode ? 'светлую' : 'тёмную'} тему
		</button>
	)
}

export default ThemeToggle
