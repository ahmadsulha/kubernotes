import './NoteItem.css'
import { getNoteTitle, getNoteSummary } from './NoteItem'

function NoteItem() {
    return (
        <div id="NoteItemContainer">
            <div id="NoteItemTitle">
                { getNoteTitle() }
            </div>
            <div id="NoteItemSummary">
                { getNoteSummary() }
            </div>
        </div>
    )
}

export default NoteItem