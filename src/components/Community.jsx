const Community = () => {
  const testimonials = [
    {
      name: "Neelamanikandan Muthupandi",
      role: "Product Manager",
      quote: "Had an awesome time at the event! Right from the start, this wasn't a usual sit-and-listen kind of event. It was fun, interactive, and full of learning.",
      avatar: "🧑‍💼"
    },
    {
      name: "Manikanda Rajan",
      role: "Product Enthusiast",
      quote: "The sessions, energy, and execution were top-notch. I genuinely wish I had learned this way back in school and college — hands-on, engaging, and deeply thoughtful.",
      avatar: "👨‍💻"
    },
    {
      name: "Siddharth VM",
      role: "Product Manager",
      quote: "Product without discovery? That's just building features, lighting them on fire, and then blaming the user for the smoke. ProductBros gets it right!",
      avatar: "🎯"
    },
    {
      name: "Fakkir Mohamed",
      role: "PM",
      quote: "This is AI in action aiding product managers to be super effective. Saturday morning well spent! Looking forward to more such events!",
      avatar: "💡"
    }
  ];

  const teamHighlights = [
    {
      icon: "🎤",
      title: "Expert Speakers",
      description: "Learn from industry leaders and experienced product professionals"
    },
    {
      icon: "🤝",
      title: "Networking",
      description: "Connect with 350+ product enthusiasts and professionals"
    },
    {
      icon: "🎓",
      title: "Hands-On Learning",
      description: "Interactive workshops and real-world case studies"
    },
    {
      icon: "🌟",
      title: "Open Community",
      description: "Inclusive space for beginners and experienced PMs alike"
    }
  ];

  return (
    <section id="community" className="py-20 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Our Community</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join a vibrant community of product professionals shaping the future together
          </p>
        </div>

        {/* Community Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {teamHighlights.map((item, index) => (
            <div 
              key={index}
              className="p-6 bg-brand-dark rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300 text-center hover:transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">What Our Community Says</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-6 bg-brand-dark rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-brand-red text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Topics */}
        <div className="bg-brand-dark p-8 rounded-lg border border-brand-red/20 mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Topics We Explore</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Product Discovery",
              "AI in Product Management",
              "Design Thinking",
              "User Research",
              "Dark UX Patterns",
              "Product Strategy",
              "Data-Driven Decisions",
              "Agile & Scrum",
              "MVP Development",
              "Product-Market Fit",
              "User Testing",
              "Product Analytics"
            ].map((topic, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-brand-red/10 border border-brand-red/30 rounded-lg text-gray-300 hover:bg-brand-red/20 hover:text-white transition-all duration-300"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Join the Product Bros Community?</h3>
          <p className="text-gray-400 mb-6">
            Connect with like-minded professionals and level up your PM game
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.productbros.club/" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Join Now
            </a>
            <a href="https://www.linkedin.com/company/productbros/people/" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Meet the Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
