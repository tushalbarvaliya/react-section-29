import { useAccordionContext } from "./Accordion";

const AccordionTitle = ({id, children, className}) => {
  const { toggle } = useAccordionContext();
  return <h3 className={className} onClick={() => toggle(id)}>{children}</h3>;
};

export default AccordionTitle;
