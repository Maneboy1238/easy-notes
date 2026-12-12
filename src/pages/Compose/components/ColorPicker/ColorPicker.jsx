import { colors } from "./ color";
export function ColorPicker({ currentColorId, setCurrentColorId }) {
  return (
    <div className="bg-zinc-100 dark:bg-zinc-700 px-6 py-2 flex flex-col gap-1 shadow-lg rounded-full mx-auto">
      <h2 className="font-bold text-base dark:text-zinc-100 text-center">Change color</h2>
      <div className="flex gap-1">
        {colors.map(color => (
          <div
            key={color.id}
            style={{
              background: color.base,
              border: currentColorId === color.id && `5px solid ${color.mid}`,
            }}
            className="shadow-md cursor-pointer size-7 rounded-full"
            onClick={() => setCurrentColorId(color.id)}>
          </div>
        ))}
      </div>
    </div>
  )
}
