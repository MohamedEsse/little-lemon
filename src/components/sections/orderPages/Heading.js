
import HeroImage from "../../../assets/food/food4.webp";

export default function Heading() {
  return (
    <header className="order-hero">
      <img
        className="order-hero-image"
        src={HeroImage}
        alt="Fresh Mediterranean ingredients"
      />

      <div className="order-hero-content">
        <span>LITTLE LEMON RESTAURANT</span>

        <h1>Order Online</h1>

        <p>
          Fresh Mediterranean food, prepared with love.
          Choose your favorite meal and enjoy!
        </p>
      </div>
    </header>
  );
}
