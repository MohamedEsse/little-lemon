import Heading from "../sections/headingPages/Heading";
import Special from "../sections/headingPages/Special";
import Testimonial from "../sections/headingPages/Testimonial";
import About from "../sections/headingPages/About";

export default function Homepage() {
  return (
    <>
      <Heading />
      <main>
        <Special />
        <Testimonial />
        <About />
      </main>
    </>
  );
}