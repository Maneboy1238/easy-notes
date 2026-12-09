import { forwardRef } from "react";
import { LuX } from "react-icons/lu";

export const Sticker = forwardRef(
  ({ sticker, mode, handleDeleteSticker, className = "", style, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        {...rest}
        style={{
          position: mode === "library" ? "relative" : "absolute",
          left: mode === "library" ? undefined : `${sticker?.left * 100}%`,
          top: mode === "library" ? undefined : `${sticker?.top * 100}%`,
          ...style,
        }}
        className={`size-16 cursor-pointer z-40 ${className}`}
      >
        {mode === "edit" && (
          <button
            type="button"
            className="absolute -top-2 -right-4 z-50"
            onClick={handleDeleteSticker}
          >
            <LuX className="stroke-zinc-100 bg-zinc-900/40 icon" />
          </button>
        )}
        <img
          style={{
            WebkitTouchCallout: "none",
            WebkitUserDrag: "none",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          src={sticker?.src}
          alt=""
          className="w-full h-full object-contain pointer-events-none"
        />
      </div>
    );
  }
);
