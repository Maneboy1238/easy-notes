import { useState } from "react"
import { Link, useParams, useNavigate } from "react-router";
import { DelBtn } from "../../components/DelBtn";
import { EditBtn } from "../../components/EditBtn"
import { Sticker } from "../../components/Sticker";
import { LuArrowLeft } from "react-icons/lu";
import { mode } from "../../constants/constants"
import { useScrollToTop } from "../../hooks/useScrollToTop";
export default function Note({ setNotes, notes }) {
  useScrollToTop()
  const [showModal, setShowModal] = useState(false)
  const navigate = useNavigate()
  const { noteId } = useParams()
  const note = notes.find(note => noteId === note.id);


  function handleDeleteNote() {
    setNotes(prev => {
      return prev.filter(note => note.id !== noteId)
    })
    navigate('/')
  }

  return (
    <section
      style={{ background: note.color.light }}
      className="page-layout relative">
      {showModal && (

        <div className='fixed z-50 inset-0 grid place-content-center dark:bg-zinc-900/90 bg-zinc-100/70'>
          <div className="bg-zinc-100 bg-linear-to-b from-zinc-100 to-zinc-200 to-95% dark:from-zinc-800  dark:to-zinc-900 dark:to-30% shadow-lg p-4 flex flex-col gap-2 rounded-lg">
            <h2 className="text-base dark:text-white font-bold">Delete this note?</h2>
            <p className="dark:text-white text-sm">This note will be deleted permanently</p>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="dark:text-white dark:bg-zinc-700 cursor-pointer bg-zinc-300 py-1 px-2 rounded-md">Back</button>
              <button
                onClick={handleDeleteNote}
                className="dark:text-white bg-red-400 py-1 px-2 cursor-pointer rounded-md font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}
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
            setShowModal={setShowModal}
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
