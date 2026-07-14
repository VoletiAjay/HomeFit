function BookingTimeline() {
  const bookings = [
    "Electrician Booked",
    "Professional Assigned",
    "On the Way",
    "Service Started",
    "Completed",
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Booking Timeline
      </h2>

      <div className="space-y-5">

        {bookings.map((item, index) => (
          <div key={index} className="flex gap-4">

            <div className="w-4 h-4 rounded-full bg-blue-600 mt-1"></div>

            <p>{item}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default BookingTimeline;