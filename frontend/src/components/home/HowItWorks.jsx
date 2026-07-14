import { motion } from "framer-motion";
import {
  Search,
  CalendarDays,
  UserCheck,
  House,
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Choose Service",
    description: "Select the service you need.",
    icon: Search,
  },
  {
    id: 2,
    title: "Book Schedule",
    description: "Pick your preferred date & time.",
    icon: CalendarDays,
  },
  {
    id: 3,
    title: "Professional Assigned",
    description: "Verified expert accepts your booking.",
    icon: UserCheck,
  },
  {
    id: 4,
    title: "Service at Home",
    description: "Relax while we complete the work.",
    icon: House,
  },
];

function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            How It Works
          </h2>

          <p className="text-gray-500 mt-3">
            Book your service in just 4 easy steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step) => {

            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                whileHover={{ y: -8 }}
                className="bg-gray-50 rounded-3xl shadow-md p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
                  <Icon
                    size={30}
                    className="text-blue-600"
                  />
                </div>

                <h3 className="text-xl font-bold mt-6">
                  {step.title}
                </h3>

                <p className="text-gray-500 mt-3">
                  {step.description}
                </p>
              </motion.div>
            );

          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;