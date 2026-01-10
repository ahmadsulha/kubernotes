import NoteItem from '../../components/NoteItem/NoteItem.tsx'

function NoteList() {
    const items = Array.from({ length: 4 });

    return (
        <>
            { items.map((_, _i) => (<NoteItem></NoteItem>))}
        </>
    );
}

export default NoteList