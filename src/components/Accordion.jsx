import React, { createContext, useContext, useState } from "react";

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
  const openItem = (id) => {
    setOpenId(id);
  };
  const closeItem = () => {
    setOpenId(null);
  };
  const contextValue = {
    openId: openId,
    openItem,
    closeItem,
  };
  return (
    <accordionContext.Provider value={contextValue}>
      <ul className={className}>{children}</ul>
    </accordionContext.Provider>
  );
};

export default Accordion;
