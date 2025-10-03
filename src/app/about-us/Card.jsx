export default function RelatedPosts() {
  const posts = [
    {
      title: "The LGBTQ+ homeownership story in numbers",
      description:
        "The fight against LGBTQ+ housing discrimination has turned a corner. Learn more.",
      link: "https://better.com/content/lgbt-housing-infographic",
    },
    {
      title: "Vishal Garg, Founder and CEO of Better",
      description:
        "Inspired by his own homebuying frustrations, Vishal Garg founded Better.",
      link: "https://better.com/content/vishal-garg-better-ceo",
    },
    {
      title: "The Year of the Home: 2020 in Review",
      description:
        "In the socially distanced world of 2020, Better helped 88,100+ new clients.",
      link: "https://better.com/content/year-of-the-home-2020-review",
    },
    {
      title: "What is Better Mortgage?",
      description:
        "We launched Better Mortgage because the mortgage industry is broken.",
      link: "https://better.com/content/what-is-better-mortgage",
    },
    {
      title: "Why I Started Better Mortgage",
      description:
        "Discover the story behind Better Mortgage and how one missed home inspired change.",
      link: "https://better.com/content/the-house-that-got-away-why-i-started-better-mortgage",
    },
    {
      title: "Finding Home: Dan and Louise",
      description:
        "They didn’t think homeownership was in the cards. Now they’re living a dream.",
      link: "https://better.com/content/getting-home-the-gallaghers-testimonal",
    },
     {
      title: "Finding Home: Finding Home: Taisha",
      description:
        "A doctor and single parent, forced to downsize after divorce, navigates debt and",
      link: "https://better.com/content/getting-home-taisha-johnson-testimonial",
    },
     {
      title: "How AI Mortgage Lending is Transforming the Home Loan Process",
      description:
        "Explore AI mortgage lending, its challenges, risk management, and how AI",
      link: "https://better.com/content/ai-mortgage-lending",
    },
     {
      title: "Self-employed? Here’s how to get a mortgage",
      description:
        "Self-employed? Here’s how to get a mortgage.",
      link: "https://better.com/content/self-employed-heres-how-to-get-a-mortgage",
    },
  ];

  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Related posts</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-lg shadow-sm bg-white flex flex-col justify-between hover:shadow-lg hover:scale-[1.02] transition-transform"
          >
            <div>
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="mt-3 text-gray-600 text-sm">{post.description}</p>
            </div>

            <a
              href={post.link}
              className="mt-4 inline-block text-green-600 font-medium hover:underline"
            >
              Read now →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}