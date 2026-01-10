import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/new-note')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/newNote"!</div>
}
