const About = () => {
  const specialties = [
    {
      icon: "📊",
      title: "Product Management",
      description: "Master the art and science of building products that users love"
    },
    {
      icon: "📚",
      title: "E-Learning",
      description: "Access curated resources and learning paths for continuous growth"
    },
    {
      icon: "🤝",
      title: "Community",
      description: "Connect with passionate professionals and industry experts"
    }
  ];

  const values = [
    "Knowledge Sharing",
    "Collaboration",
    "Continuous Learning",
    "Innovation",
    "Empathy-First Design",
    "Data-Driven Decisions"
  ];

  return (
    <section id="about" className="py-20 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">About Product Bros</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Revolutionizing Product Management through community, learning, and innovation
          </p>
        </div>

        {/* Mission Statement */}
        <div className="mb-16 p-8 bg-brand-dark border-l-4 border-brand-red rounded-lg">
          <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
          <p className="text-lg text-gray-300 leading-relaxed">
            At Product Bros, we're on a mission to revolutionize the world of Product Management by 
            fostering a vibrant and inclusive community of passionate professionals, industry experts, 
            and aspiring leaders. What sets us apart? It's our commitment to knowledge sharing, 
            collaboration, and continuous learning.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mt-4">
            Whether you're a seasoned Product Manager or just starting your journey, Product Bros 
            offers a supportive platform where you can connect with like-minded individuals, access 
            valuable resources, and stay updated on the latest trends and best practices in the field.
          </p>
        </div>

        {/* Specialties */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {specialties.map((specialty, index) => (
            <div 
              key={index}
              className="p-8 bg-brand-dark rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-5xl mb-4">{specialty.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{specialty.title}</h3>
              <p className="text-gray-400">{specialty.description}</p>
            </div>
          ))}
        </div>

        {/* Core Values */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-white mb-8">What We Value</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {values.map((value, index) => (
              <div 
                key={index}
                className="px-6 py-3 bg-brand-red/10 border border-brand-red/30 rounded-full text-gray-300 hover:bg-brand-red/20 hover:text-white transition-all duration-300"
              >
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-300 mb-6">
            Ready to level up your Product Management game?
          </p>
          <a href="https://www.productbros.club/" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Join the Community Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
