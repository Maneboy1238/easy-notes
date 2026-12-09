import { useMemo, useRef } from "react";
import { motion, useAnimation } from "motion/react";
import { Sticker } from "../../../../components/Sticker";
import { useStickerContext } from "../../../../hooks/useStickerContext";
import { calculateStickerDimensionsRelativeToAContainer, mode } from "../../../../constants/constants";

const MotionSticker = motion.create(Sticker);

const DRAG_STYLE = {
  touchAction: "none",
  userSelect: "none",
  WebkitUserSelect: "none",
  willChange: "transform",
};

export function StickerItem({ sticker }) {
  const stickerRef = useRef(null);
  const controls = useAnimation();
  const { setSticker, inputContainerRef: referenceRef } = useStickerContext();

  const memoizedStyle = useMemo(() => DRAG_STYLE, []);

  async function handleDragEnd() {
    if (!referenceRef.current || !stickerRef.current) return;

    const referenceDimension = referenceRef.current.getBoundingClientRect();
    const stickerDimension = stickerRef.current.getBoundingClientRect();
    const stickerCenterY = stickerDimension.top + stickerDimension.height / 2;

    const isInside = stickerCenterY > referenceDimension.top;

    if (isInside) {
      const { top, left } = calculateStickerDimensionsRelativeToAContainer({
        sticker: stickerRef.current,
        container: referenceRef.current,
      });
      saveSticker({ top, left });
    } else {
      await controls.start({
        x: 0,
        y: 0,
        transition: { type: "spring", stiffness: 400, damping: 30 },
      });
    }
  }

  function saveSticker({ top, left }) {
    setSticker((prev) => {
      const stickerExists = prev.find((stickerItem) => stickerItem.id === sticker.id);
      if (stickerExists) {
        return prev.map((stickerItem) =>
          stickerItem.id === sticker.id ? { ...stickerItem, top, left } : stickerItem
        );
      }
      return [...prev, { id: sticker.id, src: sticker.src, left, top }];
    });
  }

  return (
    <MotionSticker
      ref={stickerRef}
      animate={controls}
      style={memoizedStyle}
      sticker={sticker}
      mode={mode.LIBRARY}
      drag
      dragMomentum={false}
      dragElastic={0.05}
      onDragEnd={handleDragEnd}
    />
  );
}
