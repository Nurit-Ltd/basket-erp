"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const ModalBase = ({
  from,
  alignX,
  alignY,
  isModalOpen,
  setIsModalOpen,
  children,
  maxWidth,
  transitionMs = 200,
}) => {
  const effectiveAlignX = alignX || "right";
  const effectiveAlignY = alignY || "top";
  const effectiveFrom = from || "right";
  const [isClosing, setIsClosing] = useState(false);
  const shouldRender = isModalOpen || isClosing;
  const close = () => {
    // Blur any focused element inside the modal before closing
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setIsClosing(true);
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen && isClosing) {
      const t = setTimeout(() => setIsClosing(false), transitionMs);
      return () => clearTimeout(t);
    }
  }, [isModalOpen, isClosing, transitionMs]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        // Blur any focused element inside the modal before closing
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
        setIsClosing(true);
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

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      if (!isModalOpen) {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      }
    };
  }, [isModalOpen]);

  const getEnterAnimation = (from) => {
    if (from === "top") return "animate-modal-in-top";
    if (from === "bottom") return "animate-modal-in-bottom";
    if (from === "left") return "animate-modal-in-left";
    if (from === "right") return "animate-modal-in-right";
    return "animate-modal-in-fade";
  };

  const handleTransition = (from, x, y, active) => {
    if (from === "top" && x === "left" && y === "top") {
      return active
        ? "left-0 top-0 opacity-100"
        : "left-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "left" && y === "center") {
      return active
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "left-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "left" && y === "bottom") {
      return active
        ? "left-0 bottom-0 opacity-100"
        : "left-0 bottom-full opacity-50";
    } else if (from === "top" && x === "center" && y === "top") {
      return active
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "left-1/2 -translate-x-1/2 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "center" && y === "center") {
      return active
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "left-1/2 -translate-x-1/2 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "center" && y === "bottom") {
      return active
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-full opacity-50";
    } else if (from === "top" && x === "right" && y === "top") {
      return active
        ? "right-0 top-0 opacity-100"
        : "right-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "right" && y === "center") {
      return active
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "right-0 top-0 -translate-y-full opacity-50";
    } else if (from === "top" && x === "right" && y === "bottom") {
      return active
        ? "right-0 bottom-0 opacity-100"
        : "right-0 bottom-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "top") {
      return active ? "left-0 top-0 opacity-100" : "left-0 top-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "center") {
      return active
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "left-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "left" && y === "bottom") {
      return active
        ? "left-0 bottom-0 opacity-100"
        : "left-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "top") {
      return active
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "left-1/2 -translate-x-1/2 top-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "center") {
      return active
        ? "left-1/2 -translate-x-1/2 bottom-1/2 translate-y-1/2 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "center" && y === "bottom") {
      return active
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "left-1/2 -translate-x-1/2 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "top") {
      return active
        ? "right-0 top-0 opacity-100"
        : "right-0 top-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "center") {
      return active
        ? "right-0 bottom-1/2 translate-y-1/2 opacity-100"
        : "right-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "bottom" && x === "right" && y === "bottom") {
      return active
        ? "right-0 bottom-0 opacity-100"
        : "right-0 bottom-0 translate-y-full opacity-50";
    } else if (from === "left" && x === "left" && y === "top") {
      return active
        ? "left-0 top-0 opacity-100"
        : "top-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "left" && y === "center") {
      return active
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "left" && y === "bottom") {
      return active
        ? "left-0 bottom-0 opacity-100"
        : "bottom-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "top") {
      return active
        ? "left-1/2 -translate-x-1/2 top-0 opacity-100"
        : "top-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "center") {
      return active
        ? "left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "center" && y === "bottom") {
      return active
        ? "left-1/2 -translate-x-1/2 bottom-0 opacity-100"
        : "bottom-0 left-0 -translate-x-full opacity-50";
    } else if (from === "left" && x === "right" && y === "top") {
      return active
        ? "right-0 top-0 opacity-100"
        : "top-0 right-full opacity-50";
    } else if (from === "left" && x === "right" && y === "center") {
      return active
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-full opacity-50";
    } else if (from === "left" && x === "right" && y === "bottom") {
      return active
        ? "right-0 bottom-0 opacity-100"
        : "bottom-0 right-full opacity-50";
    } else if (from === "right" && x === "left" && y === "top") {
      return active ? "left-0 top-0 opacity-100" : "top-0 left-full opacity-50";
    } else if (from === "right" && x === "left" && y === "center") {
      return active
        ? "left-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 left-full opacity-50";
    } else if (from === "right" && x === "left" && y === "bottom") {
      return active
        ? "left-0 bottom-0 opacity-100"
        : "bottom-0 left-full opacity-50";
    } else if (from === "right" && x === "center" && y === "top") {
      return active
        ? "right-1/2 translate-x-1/2 top-0 opacity-100"
        : "top-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "center" && y === "center") {
      return active
        ? "right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "center" && y === "bottom") {
      return active
        ? "right-1/2 translate-x-1/2 bottom-0 opacity-100"
        : "bottom-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "top") {
      return active
        ? "right-0 top-0 opacity-100"
        : "top-0 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "center") {
      return active
        ? "right-0 top-1/2 -translate-y-1/2 opacity-100"
        : "top-1/2 -translate-y-1/2 right-0 translate-x-full opacity-50";
    } else if (from === "right" && x === "right" && y === "bottom") {
      return active
        ? "right-0 bottom-0 opacity-100"
        : "bottom-0 right-0 translate-x-full opacity-50";
    }

    return "";
  };

  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  if (!isClient || !shouldRender) return null;

  return createPortal(
    <div
      onClick={close}
      className={`${isModalOpen ? "bg-neutral-1100/48 pointer-events-auto" : "bg-neutral-1100/0 pointer-events-none"} fixed inset-0 z-50 transition-colors duration-200 ease-out`}
      inert={!isModalOpen ? true : undefined}
    >
      <div className="relative h-full w-full">
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute ${handleTransition(effectiveFrom, effectiveAlignX, effectiveAlignY, isModalOpen)} ${maxWidth ? `${maxWidth} w-full` : ""} max-h-full transition-all duration-200 ease-out`}
        >
          <div
            className={`${isModalOpen ? getEnterAnimation(effectiveFrom, effectiveAlignY) : ""}`}
          >
            {typeof children === "function" ? children({ close }) : children}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
export default ModalBase;
