import { motion } from "motion/react"
import { LuArrowDown } from "react-icons/lu";
import { StickerItem } from "./StickerItem";
import { stickerCollections } from "./stickerData";

const MotionArrowDown = motion.create(LuArrowDown)
export function StickerLibrary({ noteSticker, currentColor }) {
  return (
    <div
      style={{
        background: currentColor.mid
      }}
      className="flex flex-col gap-4 py-2.5 px-4 rounded-lg relative mb-4">
      <h2
        style={{
          color: currentColor.dark
        }}
        className="font-bold text-base text-center">Drag stickers to note below</h2>
      {
        stickerCollections.map(collection => (
          <div
            className="flex flex-col gap-2"
            key={collection.name}>
            <p
              style={{ color: currentColor.dark }}
              className="text-sm"
            >{collection.name}</p>
            <div className="flex gap-4">
              {
                collection.stickers.map(stickerItem => {

                  const stickerExists = noteSticker.find(sticker => sticker.id === stickerItem.id)
                  return (
                    !stickerExists && (
                      <StickerItem
                        key={stickerItem.id}
                        sticker={stickerItem}
                      />
                    )
                  )
                })
              }
            </div>
          </div>
        ))
      }
      <div className="sticky bottom-0 mx-auto">
        <MotionArrowDown
          style={{
            stroke: currentColor.dark
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="size-8" />
      </div>
    </div>
  )
}
