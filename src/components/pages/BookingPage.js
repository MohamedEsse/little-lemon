
import Heading from "../sections/reservePages/Heading";
import BookingForm from "../sections/reservePages/BookingForm";
import { fetchAPI } from "../../tempAPI";
import { useReducer } from "react";

export default function BookingPage() {
  function updateTimes(state, date) {
    return fetchAPI(date);
  }

  const initialTimes = fetchAPI(new Date());

  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    initialTimes
  );

  return (
    <>
      <Heading />

      <BookingForm
        availableTimes={availableTimes}
        updateTimes={dispatch}
      />
    </>
  );
}
