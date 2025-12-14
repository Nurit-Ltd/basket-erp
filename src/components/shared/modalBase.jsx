"use client";

import { useEffect } from "react";

const ModalBase = ({
  from,
  align,
  alignX,
  alignY,
  isModalOpen,
  setIsModalOpen,
  children,
}) => {
  const effectiveAlignX = alignX || align || "center";
  const effectiveAlignY = alignY || "center";

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, setIsModalOpen]);

  const handleTransition = (from, x, y) => {
    if (from === "top" && x === "left" && y === "top") {
      return isModalOpen
        ? "left-0 top-0 opacity-100"
        : "left-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "left" && y === "center") {
      return isModalOpen
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "left-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "left" && y === "bottom") {
      return isModalOpen
        ? "left-0 bottom-0 opacity-100"
        : "left-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "center" && y === "top") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "left-1/2 -translate-x-1/2 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "center" && y === "center") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "left-1/2 -translate-x-1/2 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "center" && y === "bottom") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "left-1/2 -translate-x-1/2 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "right" && y === "top") {
      return isModalOpen
        ? "right-0 top-0 opacity-100"
        : "right-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "right" && y === "center") {
      return isModalOpen
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "right-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "right" && y === "bottom") {
      return isModalOpen
        ? "right-0 bottom-0 opacity-100"
        : "right-0 top-0 -translate-y-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "top") {
      return isModalOpen
        ? "left-0 top-0 opacity-100"
        : "left-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "center") {
      return isModalOpen
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "left-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "bottom") {
      return isModalOpen
        ? "left-0 bottom-0 opacity-100"
        : "left-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "top") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "center") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "bottom") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "top") {
      return isModalOpen
        ? "right-0 top-0 opacity-100"
        : "right-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "center") {
      return isModalOpen
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "right-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "bottom") {
      return isModalOpen
        ? "right-0 bottom-0 opacity-100"
        : "right-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "left" && x === "left" && y === "top") {
      return isModalOpen
        ? "left-0 top-0 opacity-100"
        : "top-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "left" && y === "center") {
      return isModalOpen
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "left" && y === "bottom") {
      return isModalOpen
        ? "left-0 bottom-0 opacity-100"
        : "bottom-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "top") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "top-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "center") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "bottom") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "bottom-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "right" && y === "top") {
      return isModalOpen
        ? "right-0 top-0 opacity-100"
        : "top-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "right" && y === "center") {
      return isModalOpen
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "right" && y === "bottom") {
      return isModalOpen
        ? "right-0 bottom-0 opacity-100"
        : "bottom-0 left-0 -translate-x-full opacity-50";
    } else if (from === "right" && x === "left" && y === "top") {
      return isModalOpen
        ? "left-0 top-0 opacity-100"
        : "top-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "left" && y === "center") {
      return isModalOpen
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "left" && y === "bottom") {
      return isModalOpen
        ? "left-0 bottom-0 opacity-100"
        : "bottom-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "center" && y === "top") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "top-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "center" && y === "center") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "center" && y === "bottom") {
      return isModalOpen
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "bottom-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "top") {
      return isModalOpen
        ? "right-0 top-0 opacity-100"
        : "top-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "center") {
      return isModalOpen
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "bottom") {
      return isModalOpen
        ? "right-0 bottom-0 opacity-100"
        : "bottom-0 right-0 translate-x-full opacity-50";
    }

    return "";
  };

  return (
    <>
      <div
        onClick={() => setIsModalOpen(false)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setIsModalOpen(false);
          }
        }}
        className={`${isModalOpen ? "bg-neutral-1100/48 pointer-events-auto" : "bg-neutral-1100/0 pointer-events-none"} fixed inset-0 z-50 transition-colors duration-300`}
        aria-hidden={!isModalOpen}
      >
        <div className="relative h-full w-full">
          <div
            onClick={(e) => e.stopPropagation()}
            className={`absolute ${handleTransition(from, effectiveAlignX, effectiveAlignY)} transition-all duration-300`}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};
export default ModalBase;
