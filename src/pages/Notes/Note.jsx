import { Link, useParams } from "react-router";
import { DelBtn } from "../../components/DelBtn";
import { EditBtn } from "../../components/EditBtn"
import { Sticker } from "../../components/Sticker";
import { LuArrowLeft } from "react-icons/lu";
import { mode } from "../../constants/constants"
export default function Note({ setNotes, notes }) {
  const { noteId } = useParams()
  const note = notes.find(note => noteId === note.id);

  return (
    <section
      style={{ background: note.color.light }}
      className="page-layout relative">
      <div className="absolute hidden right-4 top-4 bg-zinc-100/40 dark:bg-zinc-900/40 backdrop-blur-md px-4 py-1.5 w-48 flex flex-col justify-center gap-2 rounded-lg">
        <p className="text-center text-base dark:text-white">Are you sure you want to delete this note ?</p>
        <div className="flex justify-between">
          <button className="text-white">Back</button>
          <button className="text-red-500 font-bold">Delete</button>
        </div>
      </div>
      <div className="w-full flex justify-between items-center mb-4">
        <Link
          className="w-max"
          to="/"
        >
          <LuArrowLeft
            style={{ background: note.color.mid }}
            className="icon stroke-zinc-100 w-auto" />
        </Link>
        <div className="flex gap-x-2">
          <EditBtn
            id={noteId}
            color={{
              font: note.color.dark,
              background: note.color.mid
            }}
          />
          <DelBtn
            setNotes={setNotes}
            noteId={noteId}
            color={{
              font: note.color.dark,
              background: note.color.mid
            }}
          />
        </div>
      </div>
      <div
        style={{
          position: 'relative',
          scrollbarWidth: "none"
        }}
        className="note-content gap-5 min-h-[50vh] md:min-h-[40vh] special-font"
      >
        {note.sticker.map(sticker => (
          <Sticker
            key={sticker.id}
            sticker={sticker}
            mode={mode.NOTE}
          />
        ))}
        <h2
          style={{
            color: note.color.dark
          }}
          className="note-header"
        ><pre className="whitespace-pre-wrap wrap-break-word">{note.head}</pre>
        </h2>
        <div className="text-lg">
          <pre
            style={{
              color: note.color.dark
            }}
            className="whitespace-pre-wrap wrap-break-word"
          >{note.body}</pre>
        </div>
      </div>
    </section>
  )
}
