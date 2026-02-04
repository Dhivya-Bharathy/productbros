const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    company: [
      { name: "About Us", href: "#about" },
      { name: "Events", href: "#events" },
      { name: "Community", href: "#community" },
      { name: "Contact", href: "#contact" }
    ],
    resources: [
      { name: "Product Management", href: "https://www.productbros.club/" },
      { name: "E-Learning", href: "https://www.productbros.club/" },
      { name: "LinkedIn", href: "https://www.linkedin.com/company/productbros/" },
      { name: "Posts & Updates", href: "https://www.linkedin.com/company/productbros/posts/" }
    ],
    specialties: [
      "Product Management",
      "E-Learning",
      "Community Building",
      "Professional Training"
    ]
  };

  return (
    <footer id="contact" className="bg-brand-dark border-t border-brand-red/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold mb-4">
              <span className="text-brand-red">Product</span>
              <span className="text-white">Bros.</span>
            </div>
            <p className="text-gray-400 mb-4">
              What bro, it's Product Bro!
            </p>
            <p className="text-gray-500 text-sm">
              Professional Training and Coaching
            </p>
            <div className="mt-4">
              <p className="text-gray-400 text-sm">📍 Chennai, India</p>
              <p className="text-gray-400 text-sm">📅 Founded 2023</p>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {links.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-brand-red transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {links.resources.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : '_self'}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="text-gray-400 hover:text-brand-red transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h3 className="text-white font-semibold mb-4">Specialties</h3>
            <ul className="space-y-2">
              {links.specialties.map((specialty, index) => (
                <li key={index} className="text-gray-400 text-sm">
                  • {specialty}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-brand-red/20 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6">
              <a 
                href="https://www.linkedin.com/company/productbros/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-brand-red transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="https://www.productbros.club/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-brand-red transition-colors duration-300"
                aria-label="Website"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
                </svg>
              </a>
            </div>
            <div className="text-gray-400 text-sm">
              <a href="https://www.productbros.club/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red transition-colors duration-300">
                www.productbros.club
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-red/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              © {currentYear} ProductBros. All rights reserved.
            </p>
            <p className="text-gray-600">
              #ProductManagement #Community #Innovation
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
