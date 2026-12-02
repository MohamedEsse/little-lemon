
import { useState } from "react";

export default function BookingForm(props) {
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [people, setPeople] = useState(1);
  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [occasion, setOccasion] = useState("");
  const [preferences, setPreferences] = useState("");
  const [comments, setComments] = useState("");

  function handleDateChange(e) {
    const selectedDate = e.target.value;

    setDate(selectedDate);

    const dateObject = new Date(selectedDate);

    props.updateTimes(dateObject);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const reservation = {
      fName,
      lName,
      email,
      tel,
      people,
      date,
      time: selectedTime,
      occasion,
      preferences,
      comments,
    };

    console.log("Reservation submitted:", reservation);
  }

 
return (
  <section className="booking-section">
    <div className="booking-heading">
      <h2>Book Your Table</h2>
      <p>Make your reservation and enjoy a wonderful dining experience.</p>
    </div>

    <form className="booking-form-card" onSubmit={handleSubmit}>

      <div className="booking-field">
        <label htmlFor="fName">First Name</label>
        <input
          type="text"
          id="fName"
          placeholder="Enter your first name"
          required
          minLength={2}
          maxLength={50}
          value={fName}
          onChange={(e) => setFName(e.target.value)}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="lName">Last Name</label>
        <input
          type="text"
          id="lName"
          placeholder="Enter your last name"
          minLength={2}
          maxLength={50}
          value={lName}
          onChange={(e) => setLName(e.target.value)}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          required
          minLength={4}
          maxLength={200}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="phonenum">Phone Number</label>
        <input
          type="tel"
          id="phonenum"
          placeholder="Enter your phone number"
          required
          minLength={10}
          maxLength={25}
          value={tel}
          onChange={(e) => setTel(e.target.value)}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="people">Number of Guests</label>
        <input
          type="number"
          id="people"
          min={1}
          max={100}
          required
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="date">Reservation Date</label>
        <input
          type="date"
          id="date"
          required
          value={date}
          onChange={handleDateChange}
        />
      </div>

      <div className="booking-field">
        <label htmlFor="time">Reservation Time</label>
        <select
          id="time"
          required
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
        >
          <option value="">Select a time</option>
          {props.availableTimes.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
      </div>

      <div className="booking-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="">Select an occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="booking-field">
        <label htmlFor="preferences">Seating Preferences</label>
        <select
          id="preferences"
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
        >
          <option value="">No preference</option>
          <option value="Indoors">Indoors</option>
          <option value="Outdoor (Patio)">Outdoor (Patio)</option>
          <option value="Outdoor (Sidewalk)">Outdoor (Sidewalk)</option>
        </select>
      </div>

      <div className="booking-field booking-comments">
        <label htmlFor="comments">Additional Comments</label>
        <textarea
          id="comments"
          rows={5}
          placeholder="Any special requests?"
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        />
      </div>

      <div className="booking-submit">
        <p>
          Please double-check your reservation details before submitting.
        </p>
        <button type="submit" className="action-button">
          Book Your Table
        </button>
      </div>

    </form>
  </section>
);
}
