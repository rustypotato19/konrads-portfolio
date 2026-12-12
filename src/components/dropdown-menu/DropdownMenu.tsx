// ORIGINAL SOURCE:: https://www.hover.dev/components/dropdown-menu
// Last Accessed 15th June 2026
// Modified for modularity and TypeScript friendliness

import { type Dispatch, type SetStateAction, useState } from "react";
import {
  ChevronDown,
  Grid2X2CheckIcon,
  HomeIcon,
  InfoIcon,
  SendIcon,
  TextSelectIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import type { DropdownItem, DropdownType } from "../../types/types";
import { Link, useLocation } from "react-router";
import { useDisplayContext } from "../../contexts/display/DisplayContext";

export default function DropdownMenu({ items }: DropdownType) {
  const loc = useLocation();

  const [open, setOpen] = useState<boolean>(false);

  const { isSmallScreen } = useDisplayContext();

  const defaultItems: DropdownType = {
    items: [
      { text: "Home", Icon: HomeIcon, link: "/" },
      { text: "About", Icon: InfoIcon, link: "/about" },
      { text: "Projects", Icon: Grid2X2CheckIcon, link: "/projects" },
      { text: "Experience", Icon: TextSelectIcon, link: "/cv" },
      { text: "Contact", Icon: SendIcon, link: "/contact" },
    ],
  };

  return (
    <div className="flex items-center justify-center">
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-0 cursor-default"
          aria-label="Close navigation menu"
          aria-hidden="true"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
      )}
      <motion.div animate={open ? "open" : "closed"} className="relative z-10">
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((previous) => !previous)}
          className="flex items-center gap-2 px-3 py-2 rounded-md text-(--p-green) bg-(--s-green) hover:bg-(--s-h-green) transition-all"
        >
          <motion.span variants={iconVariants} aria-hidden="true">
            <ChevronDown />
          </motion.span>
        </button>

        <motion.ul
          id="primary-navigation"
          initial={wrapperVariants.closed}
          variants={wrapperVariants}
          aria-hidden={!open}
          inert={!open}
          style={{ originY: "top", translateX: "-50%" }}
          className={`flex flex-col gap-2 p-1 rounded-lg bg-(--s-green) shadow-xl absolute top-[120%] left-[50%] w-fit overflow-hidden ${isSmallScreen && "-translate-x-7.5"}`}
        >
          {items
            ? items.map((item) => (
                <Option
                  key={item.link}
                  setOpen={setOpen}
                  Icon={item.Icon}
                  text={item.text}
                  link={item.link}
                  hidden={item.link === loc.pathname}
                />
              ))
            : defaultItems.items?.map((item) => (
                <Option
                  key={item.link}
                  setOpen={setOpen}
                  Icon={item.Icon}
                  text={item.text}
                  link={item.link}
                  hidden={item.link === loc.pathname}
                />
              ))}
        </motion.ul>
      </motion.div>
    </div>
  );
}

const Option = ({
  text,
  Icon,
  link,
  hidden,
  setOpen,
}: DropdownItem & {
  setOpen: Dispatch<SetStateAction<boolean>>;
  hidden: boolean;
}) => {
  return (
    <motion.li variants={itemVariants} hidden={hidden}>
      <Link
        to={link}
        onClick={() => setOpen(false)}
        tabIndex={hidden ? -1 : undefined}
        className="flex items-center gap-2 w-full p-2 text-xs font-medium whitespace-nowrap rounded-md hover:bg-(--p-green) text-(--p-green) hover:text-(--p-h-green) transition-colors"
      >
        <motion.span variants={actionIconVariants} aria-hidden="true">
          <Icon size={24} />
        </motion.span>
        <span>{text}</span>
      </Link>
    </motion.li>
  );
};

const wrapperVariants = {
  open: {
    scaleY: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
  closed: {
    scaleY: 0,
    transition: {
      when: "afterChildren",
      staggerChildren: 0.1,
    },
  },
};

const iconVariants = {
  open: { rotate: 180 },
  closed: { rotate: 0 },
};

const itemVariants = {
  open: {
    opacity: 1,
    y: 0,
    transition: {
      when: "beforeChildren",
    },
  },
  closed: {
    opacity: 0,
    y: -15,
    transition: {
      when: "afterChildren",
    },
  },
};

const actionIconVariants = {
  open: { scale: 1, y: 0 },
  closed: { scale: 0, y: -7 },
};
