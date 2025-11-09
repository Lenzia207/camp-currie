"use client";

import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/app/utils/utils";
import Image from "next/image";

export const ImageHoverCard = ({
  imageUrl,
  title,
  children,
  childrenClassName,
  imageClassName,
  className,
  isInCenter = false,
  isMobile = false,
}: {
  imageUrl: string;
  title: string;
  children: React.ReactNode | string;
  childrenClassName?: string;
  imageClassName?: string;
  className?: string;
  isInCenter?: boolean;
  isMobile?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [direction, setDirection] = useState<
    "top" | "bottom" | "left" | "right" | string
  >("left");

  // Auto-activate when in center on mobile
  useEffect(() => {
    if (isMobile) {
      if (isInCenter) {
        setIsActive(true);
        setDirection("bottom");
      } else {
        setIsActive(false);
      }
    }
  }, [isInCenter, isMobile, title]);

  const handleMouseEnter = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (!isMobile) {
      if (!ref.current) return;
      const direction = getDirection(event, ref.current);
      setDirectionFromNumber(direction);
      setIsActive(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsActive(false);
    }
  };

  const getDirection = (
    ev: React.MouseEvent<HTMLDivElement, MouseEvent>,
    obj: HTMLElement
  ) => {
    const { width: w, height: h, left, top } = obj.getBoundingClientRect();
    const x = ev.clientX - left - (w / 2) * (w > h ? h / w : 1);
    const y = ev.clientY - top - (h / 2) * (h > w ? w / h : 1);
    const d = Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
    return d;
  };

  const setDirectionFromNumber = (directionNumber: number) => {
    switch (directionNumber) {
      case 0:
        setDirection("top");
        break;
      case 1:
        setDirection("right");
        break;
      case 2:
        setDirection("bottom");
        break;
      case 3:
        setDirection("left");
        break;
      default:
        setDirection("left");
        break;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) {
      setIsActive(!isActive);
      setDirection("bottom");
    }
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      ref={ref}
      className={cn(
        "w-full max-w-[400px] md:max-w-[700px] lg:max-w-[500px] h-48 md:h-60 bg-transparent rounded-lg overflow-hidden group/card relative cursor-pointer transition-transform duration-300",
        className,
        isActive ? "is-active" : "",
        isInCenter && isMobile ? "scale-105" : ""
      )}
    >
      <div
        className={cn(
          "absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-40 text-white title-md transition-opacity duration-300",
          isActive ? "opacity-0" : "opacity-100"
        )}
      >
        {title}
      </div>

      <AnimatePresence mode="wait">
        {/* Card image inside */}
        <motion.div
          className="relative h-full w-full"
          initial="initial"
          whileHover={direction}
          exit="exit"
        >
          <motion.div
            className={cn(
              "absolute inset-0 w-full h-full bg-black/70 z-10 transition-opacity duration-500",
              isActive ? "opacity-100" : "opacity-0"
            )}
          />
          <motion.div
            variants={variants}
            className="h-full w-full relative bg-gray-50 dark:bg-black"
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
          >
            <Image
              alt="image"
              className={cn(
                "h-full w-full object-cover scale-[1.15]",
                imageClassName
              )}
              width="1000"
              height="1000"
              src={imageUrl}
            />
          </motion.div>

          {/* Text overlay */}
          <motion.div
            variants={textVariants}
            initial="initial"
            animate={isActive ? direction : "initial"}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
            className={cn(
              "text-white absolute inset-0 z-40 flex justify-center items-center transition-opacity duration-300",
              isActive ? "opacity-100" : "opacity-0",
              childrenClassName
            )}
          >
            {children}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

// existing variants...
const variants = {
  initial: { x: 0 },
  exit: { x: 0, y: 0 },
  top: { y: 20 },
  bottom: { y: -20 },
  left: { x: 20 },
  right: { x: -20 },
};

const textVariants = {
  initial: { y: 0, x: 0, opacity: 0 },
  exit: { y: 0, x: 0, opacity: 0 },
  top: { y: -5, opacity: 1 },
  bottom: { y: 2, opacity: 1 },
  left: { x: -2, opacity: 1 },
  right: { x: 5, opacity: 1 },
};