import React, { useState } from "react";

const SEAT_SECTION = [
  { type: "Regular", price: 150, rows: 3, seatsPerRow: 12 },
  { type: "Premium", price: 250, rows: 2, seatsPerRow: 12 },
  { type: "VIP", price: 350, rows: 1, seatsPerRow: 4 },
];

const BOOKED_SEATS = ["R1-2", "R1-3", "P4-5", "V6-1"];

const generateSeats = () => {
  let seats = [];
  let rowIdx = 0;
  SEAT_SECTION.forEach((section) => {
    for (let r = 0; r < section.rows; ++r) {
      let row = [];
      for (let s = 0; s < section.seatsPerRow; ++s) {
        row.push({
          id: `${section.type[0]}${rowIdx + 1}-${s + 1}`,
          // id: `${String.fromCharCode(65 + rowIndex)}${s + 1}`,
          type: section.type,
          price: section.price,
          row: rowIdx + 1,
          number: s + 1,
          booked: BOOKED_SEATS.includes(`${section.type[0]}${rowIdx + 1}-${s + 1}`)
        });
      }
      seats.push(row);
      rowIdx++;
    }
  });
  return seats;
};
const seatsData = generateSeats();

const CinemaSeatBookings = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const rowLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const handleSeatClick = (seat) => {
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.id === seat.id); // checking if the seat is selected
      if (exists) {
        return prev.filter((s) => s.id !== seat.id); // deselect the seats if selected
      } else {
        return [...prev, seat]; // select seats
      }
    });
  };

  const handleSeatBook = () => {
    if (selectedSeats.length === 0) {
      alert("Please select atleast one seat");
      return;
    }
    const seatList = selectedSeats.map((s) => s.id).join(", ");
    alert(`Seats Booked: ${seatList}\nTotal Amount: Rs.${totalPrice}`);
    setSelectedSeats([]);
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="max-w-5xl bg-gray-100 mx-auto shadow-lg rounded-lg overflow-x-auto">
      {/* title  */}
      <h1 className="text-2xl text-center font-bold mb-1">IMAX</h1>
      {/* screen  */}
      <div className="flex flex-col items-center gap-5 mb-2">
        <span className="text-gray-500 font-medium">Screen</span>
        <div className="w-3/4 h-4 bg-linear-to-r from-gray-300 via-gray-400 to-gray-300 shadow-inner rounded-full" />
        <span className="text-gray-500 font-medium">Screen this way</span>
      </div>
      {/* seatmap  */}
      <div className="flex flex-col gap-2 items-center mb-5">
        {seatsData.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-2 items-center">
            {/* Row Label */}
            <div className="w-6 text-right font-semibold">
              {rowLetters[rowIdx]}
            </div>

            {/* Row Seats */}
            <div className="">
              {row.map((seat, seatIdx) => (
                <button
                  key={seat.id}
                  onClick={() => {
                      if(!seat.booked) {
                        handleSeatClick(seat);
                      }
                  }}
                  // onClick={() => handleSeatClick(seat)}
                  className={`w-10 h-10 mt-1 rounded-md
            ${seat.booked ? "bg-gray-400 text-white cursor-not-allowed" : ""}
            ${!seat.booked && seat.type === "Regular" ? "bg-blue-200 hover:bg-blue-300" : ""}
            ${!seat.booked && seat.type === "Premium" ? "bg-green-200 hover:bg-green-300" : ""}
            ${!seat.booked && seat.type === "VIP" ? "bg-yellow-200 hover:bg-yellow-300" : ""}
            ${selectedSeats.find((s) => s.id === seat.id) ? "border border-red-400" : ""}
            border border-gray-400 mx-1
            ${seatIdx === Math.floor(row.length / 2) ? "ml-6" : ""} 
          `}
                >
                  {seat.number}
                </button>
              ))}
            </div>
          </div>
        ))}
        {/* legend  */}
        <div className="flex items-center justify-center gap-4 mb-2 mt-1">
          <div className="text-sm bg-green-200 p-3 rounded-md">Regular</div>
          <div className="text-sm bg-blue-200 p-3 rounded-md">Premium</div>
          <div className="text-sm bg-yellow-200 p-3 rounded-md">VIP</div>
          <div className="text-sm bg-gray-400 p-3 rounded-md">Booked</div>
        </div>
      </div>

      {/* selected seats and pricing  */}
       <div className="mb-2 p-5">
        <h2 className="font-semibold">Selected Seats:</h2>
        <div>
          {selectedSeats.length === 0 ? "None" : selectedSeats.map((s) => s.id).join(", ")}
        </div>
        <div className="mt-1">Total: Rs.{totalPrice}</div>
       </div>
      {/* booking  */}
      <button className="bg-indigo-600 rouded w-full py-2 mt-1 text-white hover:bg-indigo-700 transition cursor-pointer" onClick={handleSeatBook}>
        Book Seats
      </button>
    </div>
  );
};

export default CinemaSeatBookings;
