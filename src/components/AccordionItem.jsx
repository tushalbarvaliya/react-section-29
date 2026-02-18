import React from "react";
import { useAccordionContext } from "./Accordion";

const AccordionItem = ({ id, title, children, className }) => {
  const { openId, toggle } = useAccordionContext();
  const isOpen = openId == id;
  return (
    <li className={className}>
      <h3 onClick={()=>toggle(id)}>{title}</h3>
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
