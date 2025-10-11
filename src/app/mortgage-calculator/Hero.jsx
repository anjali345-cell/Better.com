export default function RelatedPosts() {
    const posts = [
        {  
            indexing: 1,
            title: "Share a few details",
            description:
                "Tell us about your income, credit, and home goals-it takes as little as 3 minutes and won't affect your credit score.",
        },
        {
            indexing: 2,
            title: "See your homebuying budget",
            description:
                "In minutes, we’ll show you exactly how much you can get pre-approved for—so you know your price range before you shop.",
        },
        {
            indexing: 3,
            title: "Get your pre-approval letter",
            description:
                "Download your letter instantly and start touring homes with confidence (and a stronger offer in hand).",
        },
    ];
    return (
        <section className="py-12 px-[10%] max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Simple steps to get pre-approved</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map((post, idx) => (
                    <div
                        key={idx}
                        className="p-6 border rounded-lg shadow-sm bg-green-50 flex flex-col justify-between hover:shadow-lg hover:scale-[1.02] transition-transform"
                    >
                        <div>
                            <span className="text-green-600 text-8xl">{post.indexing}</span>
                            <h3 className="text-xl font-semibold">{post.title}</h3>
                            <p className="mt-3 text-gray-600 text-sm">{post.description}</p>
                        </div>
                     
                    </div>
                ))}
            </div>
        </section>
    )};
