import { useRef } from "react"
import { useNavigate } from "react-router"
import { relativeTimeFromNow } from "../../../utils/date"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Notes({ notes }) {
  const navigate = useNavigate()
  const containerRef = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".note-card")

      cards.forEach((card) => {
        gsap.from(card, {
          rotate: "0deg",
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 50%",
            scrub: true,
          },
        })
      })
    },
    { scope: containerRef, dependencies: [notes] }
  )

  return (
    <div
      ref={containerRef}
      className="grid max-w-[1200px] w-full grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] justify-items-center gap-14 py-8"
    >
      {notes.map((note) => (
        <div
          key={note.id}
          style={{
            background: note.color.light,
            transform: `rotate(${note.rotate}deg)`,
          }}
          onClick={() => navigate(`/note/${note.id}`)}
          className="note-card flex flex-col cursor-pointer gap-4 w-[80%] max-w-[22rem] h-56 px-2 py-3 shadow-lg relative"
        >
          <div className="absolute -top-[5%] right-0 bg-orange-600 w-20 h-6 rotate-[30deg] shadow-md" />
          <div
            style={{
              color: note.color.dark,
              background: note.color.mid,
            }}
            className="text-sm py-1.5 w-fit px-3 rounded-2xl"
          >
            {relativeTimeFromNow(note.createdAt)}
          </div>
          <div className="flex flex-col gap-2 special-font">
            <h2
              style={{ color: note.color.dark }}
              className="text-lg font-bold"
            >
              {note.head}
            </h2>
            <p className="text-sm line-clamp-3">{note.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
