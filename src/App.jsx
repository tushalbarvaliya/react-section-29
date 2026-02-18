import savannaImg from "./assets/african-savanna.jpg";
import amazonImg from "./assets/amazon-river.jpg";
import caribbeanImg from "./assets/caribbean-beach.jpg";
import desertImg from "./assets/desert-dunes.jpg";
import forestImg from "./assets/forest-waterfall.jpg";

import Place from "../Place";
import Accordion from "./components/Accordion";
import SearchableList from "./components/SearchableList";
const PLACES = [
  {
    id: "african-savanna",
    image: savannaImg,
    title: "African Savanna",
    description: "Experience the beauty of nature.",
  },
  {
    id: "amazon-river",
    image: amazonImg,
    title: "Amazon River",
    description: "Get to know the largest river in the world.",
  },
  {
    id: "caribbean-beach",
    image: caribbeanImg,
    title: "Caribbean Beach",
    description: "Enjoy the sun and the beach.",
  },
  {
    id: "desert-dunes",
    image: desertImg,
    title: "Desert Dunes",
    description: "Discover the desert life.",
  },
  {
    id: "forest-waterfall",
    image: forestImg,
    title: "Forest Waterfall",
    description: "Listen to the sound of the water.",
  },
];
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
      <section>
        <SearchableList items={PLACES} itemKeyFn={(item) => item.id}>
          {(item) => <Place item={item} />}
        </SearchableList>
        <SearchableList items={["item 1", "item 2"]} itemKeyFn={(item) => item}>
          {(item) => item}
        </SearchableList>
      </section>
    </main>
  );
}

export default App;
