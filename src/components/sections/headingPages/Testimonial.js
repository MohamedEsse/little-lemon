const testimonials = [
  {
    name: "Salman Ahmed",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    feedback: "This is the best Mediterranean food that I've ever had!",
  },
  {
    name: "Mohamed Ali",
    image: "https://i.pravatar.cc/150?img=11",
    rating: 5,
    feedback: "The cozy vibes and delicious food here are amazing!",
  },
  {
    name: "Ahmed Abdilahi",
    image: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    feedback: "Little Lemon has the best flavor and texture!",
  },
  {
    name: "Abdiqani Mohamed",
    image: "https://i.pravatar.cc/150?img=13",
    rating: 4,
    feedback: "Great food, welcoming staff, and cozy atmosphere.",
  },
];

function TestimonialCarousel() {
  return (
    <section className="testimonials">
      <h2>Testimonials</h2>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
          <article className="testimonial-card" key={index}>
            <img
              src={item.image}
              alt={item.name}
              className="customer-image"
            />

            <h3>{item.name}</h3>

            <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </div>

            <p>{item.feedback}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TestimonialCarousel;