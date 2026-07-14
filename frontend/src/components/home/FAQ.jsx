import { useState } from "react";
import faqs from "../../assets/data/faqs";
import FAQItem from "./FAQItem";

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-4">
            Everything you need to know about HomeFit.
          </p>

        </div>

        <div className="mt-14 space-y-5">

          {faqs.map((faq, index) => (

            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={active === index}
              onClick={() =>
                setActive(active === index ? null : index)
              }
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;