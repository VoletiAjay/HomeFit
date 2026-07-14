import { useParams } from "react-router-dom";

function ServiceDetails() {
  const { id } = useParams();

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold">
        Service Details
      </h1>

      <p className="mt-5">
        Service ID: {id}
      </p>

    </main>
  );
}

export default ServiceDetails;