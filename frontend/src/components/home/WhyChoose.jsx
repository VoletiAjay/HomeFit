import {
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Wallet,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Verified Professionals",
    description:
      "Every professional is background verified and quality checked.",
  },
  {
    id: 2,
    icon: Clock3,
    title: "On Time Service",
    description:
      "Book instantly and get professionals at your preferred time.",
  },
  {
    id: 3,
    icon: BadgeCheck,
    title: "Quality Guaranteed",
    description:
      "Premium service experience with customer satisfaction guarantee.",
  },
  {
    id: 4,
    icon: Wallet,
    title: "Transparent Pricing",
    description:
      "No hidden charges. Pay only for what you book.",
  },
];

function WhyChoose() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            Why Choose HomeFit?
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Trusted by thousands of customers across multiple home services.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                  <Icon
                    size={32}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="text-2xl font-bold mt-6">

                  {item.title}

                </h3>

                <p className="text-gray-600 mt-4 leading-7">

                  {item.description}

                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;