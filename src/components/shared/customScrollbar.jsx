"use client";

import { useRef, useState, useEffect, useCallback } from "react";

const CustomScrollbar = ({ children, className = "" }) => {
  const contentRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const scrollThumbRef = useRef(null);
  const [thumbHeight, setThumbHeight] = useState(20);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const handleResize = useCallback(() => {
    if (!contentRef.current) return;

    const { clientHeight, scrollHeight } = contentRef.current;

    // Check if content is overflowing
    const hasOverflow = scrollHeight > clientHeight;
    setIsOverflowing(hasOverflow);

    if (hasOverflow && scrollTrackRef.current) {
      const trackSize = scrollTrackRef.current.clientHeight;
      const thumbHeightPercentage = clientHeight / scrollHeight;
      const calculatedHeight = Math.max(thumbHeightPercentage * trackSize, 20);
      setThumbHeight(calculatedHeight);
    }
  }, []);

  const handleThumbPosition = useCallback(() => {
    if (
      !contentRef.current ||
      !scrollTrackRef.current ||
      !scrollThumbRef.current
    ) {
      return;
    }
    const {
      scrollTop: contentTop,
      scrollHeight: contentHeight,
      clientHeight: contentClientHeight,
    } = contentRef.current;
    const { clientHeight: trackHeight } = scrollTrackRef.current;

    const scrollPercentage = contentTop / (contentHeight - contentClientHeight);
    const maxThumbTop = trackHeight - thumbHeight;
    const newTop = scrollPercentage * maxThumbTop;

    const thumb = scrollThumbRef.current;
    thumb.style.top = `${newTop}px`;
  }, [thumbHeight]);

  // Check overflow on content changes
  useEffect(() => {
    const contentElement = contentRef.current;
    if (!contentElement) return;

    // Initial check
    handleResize();

    // Observe content size changes (container resize)
    const contentObserver = new ResizeObserver(() => {
      handleResize();
    });

    // Observe DOM mutations (content added/removed/changed)
    const mutationObserver = new MutationObserver(() => {
      handleResize();
    });

    contentObserver.observe(contentElement);
    mutationObserver.observe(contentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });

    return () => {
      contentObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [handleResize]);

  // Handle scrollbar sizing and positioning when overflowing
  useEffect(() => {
    if (!isOverflowing) return;

    const trackElement = scrollTrackRef.current;
    if (!trackElement) return;

    // Initial calculation
    handleResize();
    handleThumbPosition();

    // Observe track size changes (for window resize)
    const trackObserver = new ResizeObserver(() => {
      handleResize();
      handleThumbPosition();
    });

    trackObserver.observe(trackElement);

    return () => {
      trackObserver.disconnect();
    };
  }, [isOverflowing, handleResize, handleThumbPosition]);

  useEffect(() => {
    const ref = contentRef.current;
    if (ref) {
      ref.addEventListener("scroll", handleThumbPosition);
    }
    return () => {
      ref?.removeEventListener("scroll", handleThumbPosition);
    };
  }, [handleThumbPosition]);

  const handleThumbMousedown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleThumbMouseup = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
    }
  }, [isDragging]);

  const handleThumbMousemove = useCallback(
    (e) => {
      if (isDragging && contentRef.current && scrollTrackRef.current) {
        e.preventDefault();
        e.stopPropagation();
        const {
          scrollHeight: contentScrollHeight,
          clientHeight: contentClientHeight,
        } = contentRef.current;

        const { top: trackTop } =
          scrollTrackRef.current.getBoundingClientRect();
        const { clientHeight: trackHeight } = scrollTrackRef.current;

        const thumbTop = e.clientY - trackTop;
        const maxThumbTop = trackHeight - thumbHeight;
        const clampedThumbTop = Math.max(0, Math.min(thumbTop, maxThumbTop));

        const scrollPercentage = clampedThumbTop / maxThumbTop;
        const maxScrollTop = contentScrollHeight - contentClientHeight;

        contentRef.current.scrollTop = scrollPercentage * maxScrollTop;
      }
    },
    [isDragging, thumbHeight],
  );

  useEffect(() => {
    document.addEventListener("mousemove", handleThumbMousemove);
    document.addEventListener("mouseup", handleThumbMouseup);
    return () => {
      document.removeEventListener("mousemove", handleThumbMousemove);
      document.removeEventListener("mouseup", handleThumbMouseup);
    };
  }, [handleThumbMousemove, handleThumbMouseup]);

  const handleTrackClick = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      const { current: trackCurrent } = scrollTrackRef;
      const { current: contentCurrent } = contentRef;
      if (trackCurrent && contentCurrent) {
        const { clientY } = e;
        const target = e.target;
        const rect = target.getBoundingClientRect();
        const trackTop = rect.top;
        const thumbOffset = -(thumbHeight / 2);
        const clickRatio =
          (clientY - trackTop + thumbOffset) / trackCurrent.clientHeight;
        const scrollAmount = Math.floor(
          clickRatio * contentCurrent.scrollHeight,
        );
        contentCurrent.scrollTo({
          top: scrollAmount,
          behavior: "smooth",
        });
      }
    },
    [thumbHeight],
  );

  return (
    <div className="relative h-full w-full">
      <div
        ref={contentRef}
        className={`scrollbar-hide h-full w-full overflow-y-scroll pr-2 ${className}`}
      >
        {children}
      </div>
      {isOverflowing && (
        <div
          ref={scrollTrackRef}
          className="absolute top-0 right-0 bottom-0 flex w-2 cursor-pointer items-start justify-center"
          onClick={handleTrackClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={scrollThumbRef}
            className={`rounded-full bg-purple-600 transition-all duration-200 ease-out ${
              isHovered || isDragging ? "w-2" : "w-0.5"
            }`}
            style={{
              height: `${thumbHeight}px`,
              cursor: isDragging ? "grabbing" : "grab",
              position: "absolute",
            }}
            onMouseDown={handleThumbMousedown}
          />
        </div>
      )}
    </div>
  );
};

export default CustomScrollbar;
