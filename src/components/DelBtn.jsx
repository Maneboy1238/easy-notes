import { LuTrash2 } from "react-icons/lu"

export function DelBtn({ setShowModal, color }) {
  return (
    <button onClick={() => setShowModal(true)}>
      <LuTrash2
        style={{
          stroke: color?.font,
          background: color?.background
        }}
        className="icon"
      />
    </button>
  )
}
