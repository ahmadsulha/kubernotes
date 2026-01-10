import NoteItem from '../../components/NoteItem/NoteItem.tsx'
import { Link } from '@tanstack/react-router';
import './NoteList.css'


function NoteList() {
    const items = Array.from({ length: 4 });

    return (
        <>
            <div>{ items.map((_, _i) => (<NoteItem></NoteItem>))}</div>
            <div id="new-note-button"><Link to='/new-note'><img src="src/assets/new-note-button.svg"></img></Link></div>
        </>
    );
}

export default NoteList