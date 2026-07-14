function OfferCard({ offer }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-8">

        <h2 className="text-3xl font-bold">
          {offer.discount}
        </h2>

        <p className="mt-3">
          {offer.title}
        </p>

      </div>

      <div className="p-6">

        <p className="text-gray-600 leading-7">
          {offer.description}
        </p>

        <button className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl">

          Claim Offer

        </button>

      </div>

    </div>
  );
}

export default OfferCard;