import React from "react";
import { useAccordionContext } from "./Accordion";

const AccordionItem = ({ id, title, children, className }) => {
  const { openId, openItem, closeItem } = useAccordionContext();
  const isOpen = openId == id;
  function handelClick() {
    if (isOpen) {
      closeItem();
    } else {
      openItem(id);
    }
  }
  return (
    <li className={className}>
      <h3 onClick={handelClick}>{title}</h3>
      <div
        className={
          isOpen ? "accordion-item-content open" : "accordion-item-content"
        }
      >
        {children}
      </div>
    </li>
  );
};

export default AccordionItem;
