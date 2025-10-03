export default function Timeline() {
  const events = [
    {
      year: "2014",
      text: "After Vishal Garg’s first attempt to purchase his own dream home, he quickly realized that the homebuying process is unnecessarily broken. This inspired him to found a technology-first company led by engineers and data experts..."
    },
    {
      year: "2015",
      text: "Better Mortgage funds its first mortgage loan entirely online (without a single phone call!)."
    },
    {
      year: "2016",
      text: "Better Mortgage becomes a Fannie Mae approved seller + servicer and establishes relationships with top mortgage investors."
    },
    {
      year: "2017",
      text: "Better Mortgage raises $15 million in Series C funding, led by 8VC."
    },
    {
      year: "2018",
      text: "Better Mortgage raises $160 million in Series D funding, led by Activant Capital and Pine Brook."
    },
    {
      year: "2019",
      text: "Better Mortgage launches its pilot partnership with American Express to deliver a seamless homebuying experience to AMEX customers."
    },
    {
      year: "2022",
      text: "Better Mortgage becomes the first fintech to fund $100B home loans entirely online."
    },
    {
      year: "Today",
      text: "You become part of the story by joining tens of thousands of happy Better Mortgage borrowers."
    }
  ];

  return (
    <div className="relative w-full py-20 bg-white">
      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 h-full w-1 bg-gray-200 -translate-x-1/2"></div>

      <div className="flex flex-col space-y-20">
        {events.map((event, index) => (
          <div key={index} className="relative flex items-center">
            {/* Year Badge */}
            <div className="absolute left-1/2 -translate-x-1/2 bg-green-800 text-white px-4 py-1 rounded-full font-semibold shadow">
              {event.year}
            </div>

            {/* Content Box */}
            <div
              className={`w-1/4 p-15 text-sm bg-gray-100 rounded-lg shadow-md ${index % 2 === 0 ? "ml-auto mr-10 text-left" : "mr-auto ml-10 text-left"
                }`}
            >
              <p className="text-gray-700">{event.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
