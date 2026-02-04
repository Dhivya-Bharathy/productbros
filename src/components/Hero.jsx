const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-brand-red/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-brand-red/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-brand-red">Product</span>
            <span className="text-white">Bros.</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-400 mb-4">
            What bro, it's Product Bro!
          </p>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Where Product Management Thrives! 🚀
          </p>

          {/* Description */}
          <p className="text-lg text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to revolutionize the world of Product Management by fostering a vibrant 
            and inclusive community of passionate professionals, industry experts, and aspiring leaders.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#about" className="btn-primary">
              Learn More
            </a>
            <a href="https://www.linkedin.com/company/productbros/" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Follow Us on LinkedIn
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            <div className="p-6 bg-brand-gray/50 rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300">
              <div className="text-4xl font-bold text-brand-red mb-2">11-50</div>
              <div className="text-gray-400">Team Members</div>
            </div>
            <div className="p-6 bg-brand-gray/50 rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300">
              <div className="text-4xl font-bold text-brand-red mb-2">2023</div>
              <div className="text-gray-400">Founded</div>
            </div>
            <div className="p-6 bg-brand-gray/50 rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300">
              <div className="text-4xl font-bold text-brand-red mb-2">356+</div>
              <div className="text-gray-400">Followers</div>
            </div>
            <div className="p-6 bg-brand-gray/50 rounded-lg border border-brand-red/20 hover:border-brand-red transition-all duration-300">
              <div className="text-4xl font-bold text-brand-red mb-2">Chennai</div>
              <div className="text-gray-400">Based In</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
