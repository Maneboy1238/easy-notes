import { useRef } from "react";
import { motion } from "motion/react";
import { Sticker } from "../../../../components/Sticker";
import { useStickerContext } from "../../../../hooks/useStickerContext";
import { calculateStickerDimensionsRelativeToAContainer, mode } from "../../../../constants/constants";

const MotionSticker = motion.create(Sticker);

export function StickerItem({ sticker }) {
  const stickerRef = useRef(null);
  const { setSticker, dragConstraintsRef, inputContainerRef: referenceRef } = useStickerContext()

  function handleDragEnd() {
    if (!referenceRef.current && !stickerRef.current) return

    const referenceDimension = referenceRef.current.getBoundingClientRect();
    const stickerDimension = stickerRef.current.getBoundingClientRect();
    const stickerCenterY = stickerDimension.top + stickerDimension.top / 2

    const isInside = stickerCenterY > referenceDimension.top;
    if (isInside) {
      const { top, left } = calculateStickerDimensionsRelativeToAContainer({ sticker: stickerRef.current, container: referenceRef.current })
      saveSticker({ top, left })
    }
  }

  function saveSticker({ top, left }) {
    setSticker(prev => {
      const stickerExists = prev.find(stickerItem => stickerItem.id === sticker.id);
      if (stickerExists) {
        return prev.map(stickerItem => (
          stickerItem.id === sticker.id ? (
            {
              ...stickerItem,
              top,
              left
            }
          ) : stickerItem
        ))
      } else {
        return [
          ...prev,
          {
            id: sticker.id,
            src: sticker.src,
            left,
            top
          }
        ]
      }
    }
    )
  }

  return (

    <MotionSticker
      style={{
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none"
      }}
      ref={stickerRef}
      sticker={sticker}
      mode={mode.LIBRARY}
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      dragConstraints={dragConstraintsRef}
    />
  )
}
