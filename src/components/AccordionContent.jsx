import React from "react";
import { useAccordionContext } from "./Accordion";

const AccordionContent = ({ className, children ,id}) => {
  const { openId } = useAccordionContext();
  const isOpen = openId == id;
  return (
    <div className={isOpen ? `${className ?? " "}  open` : `${className ?? " "} close`}>
      {children}
    </div>
  );
};

export default AccordionContent;
