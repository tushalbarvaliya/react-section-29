import Accordion from "./components/Accordion";
import AccordionItem from "./components/AccordionItem";

function App() {
  return (
    <main>
      <section>
        <h2>Why Work with Us?</h2>
        <Accordion className={"accordion"}>
          <Accordion.item
            className={"accordion-item"}
            id={'ee'}
            title={"we got 20 years of experience"}
          >
            <article>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                velit sint vel, repellat non ipsa.
              </p>
            </article>
          </Accordion.item>
        </Accordion>
        <Accordion className={"accordion"}>
          <Accordion.item
          id={'jj'}
            className={"accordion-item"}
            title={"we got 20 years of experience"}
          >
            <article>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                velit sint vel, repellat non ipsa.
              </p>
            </article>
          </Accordion.item>
        </Accordion>
      </section>
    </main>
  );
}

export default App;
