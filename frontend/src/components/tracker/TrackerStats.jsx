import TrackerCard from "./TrackerCard";

function TrackerStats() {
  return (
    <section className="grid md:grid-cols-4 gap-6">

      <TrackerCard
        title="Total Bookings"
        value="18"
        color="text-blue-600"
      />

      <TrackerCard
        title="Completed"
        value="11"
        color="text-green-600"
      />

      <TrackerCard
        title="Upcoming"
        value="5"
        color="text-orange-500"
      />

      <TrackerCard
        title="Cancelled"
        value="2"
        color="text-red-500"
      />

    </section>
  );
}

export default TrackerStats;