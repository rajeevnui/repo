
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import App from '../App.jsx'

describe('ProfilePage', () => {
  it('renders student by default', async () => {
    render(<App />)
    expect(screen.getByText(/Unified Profile/i)).toBeInTheDocument()
    // Student details
    expect(screen.getByText(/Student Details/i)).toBeInTheDocument()
    expect(screen.getByText(/GPA/i)).toBeInTheDocument()
  })

  it('switches to Teacher and shows relevant fields', async () => {
    render(<App />)
    const roleSelect = screen.getByLabelText('role-selector')
    await userEvent.click(roleSelect)
    // open listbox and choose Teacher
    const teacherOption = await screen.findByRole('option', { name: /Teacher/i })
    await userEvent.click(teacherOption)
    // Check teacher content
    expect(await screen.findByText(/Teacher Details/i)).toBeInTheDocument()
    expect(screen.getByText(/Subjects/i)).toBeInTheDocument()
  })
})
