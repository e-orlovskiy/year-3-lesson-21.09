import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

export const ThemeProvider = ({ children }) => {
	const [isDarkMode, setIsDarkMode] = useState(false)

	useEffect(() => {
		if (isDarkMode) document.body.classList.add('dark')
		if (!isDarkMode) document.body.classList.remove('dark')
	}, [isDarkMode])

	const toggleTheme = () => {
		setIsDarkMode(prevMode => !prevMode)
	}

	const value = {
		isDarkMode,
		toggleTheme
	}

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
