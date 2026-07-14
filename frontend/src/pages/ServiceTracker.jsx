import TrackerStats from "../components/tracker/TrackerStats";
import BookingTimeline from "../components/tracker/BookingTimeline";
import BookingCalendar from "../components/tracker/BookingCalendar";

function ServiceTracker() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-8">
        Service Tracker
      </h1>

      <TrackerStats />

      <BookingTimeline />

      <BookingCalendar />

    </main>
  );
}

export default ServiceTracker;