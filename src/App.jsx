import Accordion from "./components/Accordion";

function App() {
  return (
    <main>
      <section>
        <h2>Why Work with Us?</h2>
        <Accordion className={"accordion"}>
          <Accordion.Item className={"accordion-item"}>
            <Accordion.Title id={"ee"} className={"accordion-item-title"}>
              we got 20 years of experience
            </Accordion.Title>
            <Accordion.Content id={"ee"} className={"accordion-item-content"}>
              <article>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                  velit sint vel, repellat non ipsa.
                </p>
              </article>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
        <Accordion className={"accordion"}>
          <Accordion.Item className={"accordion-item"}>
            <Accordion.Title id={"jj"} className={"accordion-item-title"}>
              we got 20 years of experience
            </Accordion.Title>
            <Accordion.Content id={"jj"} className={"accordion-item-content"}>
              <article>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam
                  velit sint vel, repellat non ipsa.
                </p>
              </article>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </section>
    </main>
  );
}

export default App;
