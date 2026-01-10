import { createFileRoute } from '@tanstack/react-router'
import NoteList from '../pages/NoteList/NoteList'

export const Route = createFileRoute('/note-list')({
  component: NoteList,
})

