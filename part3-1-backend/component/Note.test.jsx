import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import Note from '../../part2-2/src/Note.jsx'

test('renders content', () => {
    const note = {
        content: 'Component testing is done with react-testing-library',
        important: true
    }

    render(<Note note={note} />)

    const element = screen.getByText('Component testing is done with react-testing-library')
    expect(element).toBeDefined()
})