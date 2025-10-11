export default function RelatedPosts() {
    const posts = [
        {
            title: "Affordability calculator",
            description:
                "See how much home you can comfortably afford before you start shopping.",
            link: "",
            path: "Calculate my budget",
        },
        {
            title: "Rent vs. Buy Calculator",
            description:
                "Determine whether renting or buying is the best option for you.",
            link: "",
            path: "Compare my costs",
        },
        {
            title: "HELOC payment calculator",
            description:
                "Know what getting cash from your home could cost before you decide.",
            link: "",
            path: "Calculate my HELOC payment",
        },
        {
            title: "Mortgage rates",
            description:
                "Stay on top of rates so you can lock in the right one at the right time",
            link: "",
            path: "View mortgage rates",
        },
        {
            title: "HELOC rates",
            description:
                "Compare the latest HELOC rates and understand your options.",
            link: "",
            path: "View HELOC rates",
        },
        {
            title: "Refinance rates",
            description:
                "Check current refi rates to see if lowering your payment is within reach.",
            link: "",
            path: "View refinance rates",
        },

    ];

    return (
        <section className="py-12 px-[10%] max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">More resources: Rates & Calculators</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map((post, idx) => (
                    <div
                        key={idx}
                        className="p-6 border rounded-lg shadow-sm bg-green-50 flex flex-col justify-between hover:shadow-lg hover:scale-[1.02] transition-transform"
                    >
                        <div>
                            <h3 className="text-xl font-semibold">{post.title}</h3>
                            <p className="mt-3 text-gray-600 text-sm">{post.description}</p>
                        </div>

                        <a
                            href={post.link}
                            className="mt-4 inline-block text-green-800 font-medium-bold hover:underline"
                        >
                            {post.path}
                        </a>
                    </div>
                ))}
            </div>


        </section>


    );
}