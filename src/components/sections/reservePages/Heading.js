import HeroImage from "../../../assets/food/food4.webp";

export default function Heading() {
  return (
    <header className="reservation-hero">
      <img
        className="reservation-hero-image"
        src={HeroImage}
        alt="Fresh ingredients at Little Lemon"
      />

      <div className="reservation-hero-content">
        <span>MAKE YOUR VISIT SPECIAL</span>
        <h1>Reserve a Table</h1>
        <p>
          Enjoy delicious Mediterranean food.
          Book your table and join us for a wonderful dining experience.
        </p>
      </div>
    </header>
  );
};