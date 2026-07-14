import { ChevronDown, ChevronUp } from "lucide-react";

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="bg-white rounded-2xl shadow">

      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-6"
      >

        <h3 className="font-semibold text-left">
          {faq.question}
        </h3>

        {isOpen ? (
          <ChevronUp />
        ) : (
          <ChevronDown />
        )}

      </button>

      {isOpen && (

        <div className="px-6 pb-6 text-gray-600 leading-7">

          {faq.answer}

        </div>

      )}

    </div>
  );
}

export default FAQItem;