import React, { createContext, useContext, useState } from "react";
import AccordionItem from "./AccordionItem";
import AccordionContent from "./AccordionContent";
import AccordionTitle from "./AccordionTItle";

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


  function toggle(id) {
    setOpenId((prevId) => (prevId == id ? null : id));
  }
  const contextValue = {
    openId: openId,
    toggle,
  };
  return (
    <accordionContext.Provider value={contextValue}>
      <ul className={className}>{children}</ul>
    </accordionContext.Provider>
  );
};

export default Accordion;

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;
