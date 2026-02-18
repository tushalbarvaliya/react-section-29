import React, { createContext, useContext, useState } from "react";
import AccordionItem from "./AccordionItem";

const accordionContext = createContext();

export function useAccordionContext() {
  const ctx = useContext(accordionContext);

  if (!ctx) {
    throw new Error(
      "Accordion related Component must wrapped by <Accordion> .",
    );
  }
  return ctx;
}

const Accordion = ({ className, children }) => {
  const [openId, setOpenId] = useState();
  // const openItem = (id) => {
  //   setOpenId(id);
  // };
  // const closeItem = () => {
  //   setOpenId(null);
  // };

  function toggle(id) {
    setOpenId((prevId) => (prevId == id ? null : id));
  }
  const contextValue = {
    openId: openId,
    // openItem,
    // closeItem,
    toggle,
  };
  return (
    <accordionContext.Provider value={contextValue}>
      <ul className={className}>{children}</ul>
    </accordionContext.Provider>
  );
};

export default Accordion;

Accordion.item = AccordionItem;
