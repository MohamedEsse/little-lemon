
import HeroImage from "../../../assets/food/food4.webp";

export default function Heading() {
  return (
    <header className="about-hero">
      <img
        className="about-hero-image"
        src={HeroImage}
        alt="Fresh Mediterranean ingredients"
      />

      <div className="about-hero-content">
        <span>WELCOME TO LITTLE LEMON</span>
        <h1>Our Story</h1>
        <p>
          Fresh ingredients, Mediterranean flavors,
          and a passion for bringing people together.
        </p>
      </div>
    </header>
  );
}
