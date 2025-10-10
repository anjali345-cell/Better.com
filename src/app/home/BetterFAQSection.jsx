import React from "react";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    id: 1,
    title:
      "How AI Mortgage Lending is Transforming the Home Loan Process",
    text: "",
    img: "/image2.webp",
  },
  {
    id: 2,
    title: "One Day Mortgage",
    text: "Kick your home loan into hyperdrive. Going from locked rate to Commitment Letter takes weeks for traditional lenders. We do it in a single day.",

  },
  {
    id: 3,
    title: "Better HELOC",
    text: "Introducing One Day HELOC — your express lane to getting cash from your home. Access up to 90% of your home equity as cash in as little as 7 days.",
    img: "https://media.better.com/better-com/homepage/learning-center/better-heloc.webp",
  },
  {
    id: 4,
    title: "Insurance",
    img: "https://media.better.com/better-com/homepage/learning-center/insurance.webp",
  },
];

const BetterFAQSection = () => {
  return (
    <section className="bg-[#FFFDF9] px-6 md:px-20 py-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 md:mb-0">
          Got questions? <br className="md:hidden" /> We’ve got answers
        </h2>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3">
          <button className="border border-gray-300 px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition">
            Our products
          </button>
          <button className="border border-gray-300 px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition">
            Calculators
          </button>
          <button className="border border-gray-300 px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition">
            Guides & FAQs
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {cards.slice(0, 2).map((card) => (
          <div
            key={card.id}
            className="bg-[#E9F3EE] hover:bg-[#DFF0E8] transition rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-800">
                {card.title}
              </h3>
              {card.text && (
                <p className="text-sm text-gray-600 mb-4">{card.text}</p>
              )}
              <ArrowRight className="text-[#004733] w-5 h-5" />
            </div>
            <img
              src={card.img}
              alt={card.title}
              className="mt-4 rounded-xl object-cover"
            />
          </div>
        ))}

        {/* Side big card */}
        <div className="bg-[#E9F3EE] hover:bg-[#DFF0E8] transition rounded-2xl p-6 flex flex-col justify-between cursor-pointer">
          <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-800">
            One Day Mortgage
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            Kick your home loan into hyperdrive. Going from locked rate to
            Commitment Letter takes weeks for traditional lenders. We do it in
            a single day.
          </p>
          <ArrowRight className="text-[#004733] w-5 h-5" />
          {/* <img
            src="/faq2.webp"
            alt="One Day Mortgage"
            className="mt-4 rounded-xl object-cover"
          /> */}
        </div>
      </div>

      {/* Lower row */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {cards.slice(2).map((card) => (
          <div
            key={card.id}
            className="bg-[#E9F3EE] hover:bg-[#DFF0E8] transition rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-800">
                {card.title}
              </h3>
              {card.text && (
                <p className="text-sm text-gray-600 mb-4">{card.text}</p>
              )}
              <ArrowRight className="text-[#004733] w-5 h-5" />
            </div>
            <img
              src={card.img}
              alt={card.title}
              className="mt-4 rounded-xl object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default BetterFAQSection;
