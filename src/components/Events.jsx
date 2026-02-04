const Events = () => {
  const events = [
    {
      title: "Mastering Product Discovery in the AI Era",
      date: "May 10, 2025",
      location: "IDP Education Ltd, Chennai",
      description: "An interactive event featuring hands-on workshops on AI-powered product discovery, dark UX patterns, and real-world product thinking.",
      highlights: [
        "AI in Product Discovery workshop by Abinesh Maniraja",
        "Hands-on prototyping with AI tools",
        "Understanding Dark UX patterns",
        "DVF Framework deep-dive"
      ],
      attendees: "50+"
    },
    {
      title: "From Hype to Reality: Grounded Product Discovery",
      date: "July 26, 2025",
      location: "Wolters Kluwer, Ramanujan IT City",
      description: "Atlassian Community Event exploring how to use AI intentionally in the product discovery process.",
      highlights: [
        "Debunking AI hype with real examples",
        "AI + Human intuition as superpowers",
        "Practical product discovery frameworks",
        "Community networking"
      ],
      attendees: "60+"
    },
    {
      title: "Open Mic & Community Meetup",
      date: "Ongoing",
      location: "Various Locations, Chennai",
      description: "Regular open mic sessions where product enthusiasts share insights, challenges, and celebrate successes together.",
      highlights: [
        "Knowledge sharing sessions",
        "Networking with PMs",
        "Case study discussions",
        "Product critiques"
      ],
      attendees: "30+ per session"
    }
  ];

  return (
    <section id="events" className="py-20 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Our Events</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join us at our interactive workshops, meetups, and community events
          </p>
        </div>

        {/* Events Grid */}
        <div className="space-y-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-brand-gray/50 rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-gray-400 mb-4">
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>👥</span>
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">{event.description}</p>
                
                <div className="border-t border-brand-red/20 pt-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Event Highlights:</h4>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {event.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-400">
                        <span className="text-brand-red mt-1">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center p-8 bg-brand-gray/30 rounded-lg border border-brand-red/20">
          <h3 className="text-2xl font-bold text-white mb-4">Don't Miss Our Next Event!</h3>
          <p className="text-gray-400 mb-6">
            Follow us on LinkedIn to stay updated on upcoming events and meetups
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.linkedin.com/company/productbros/posts/" target="_blank" rel="noopener noreferrer" className="btn-primary">
              View All Events
            </a>
            <a href="#contact" className="btn-secondary">
              Get Notified
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
