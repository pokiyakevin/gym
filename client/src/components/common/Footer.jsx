import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-paper pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-heading font-bold italic text-primary group-hover:text-white transition-colors">
                BEAST<span className="text-white group-hover:text-primary">MODE</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Unleash your inner beast. We provide world-class training, expert coaches, and a community that pushes you to be your best self.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
                >
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Team', path: '/trainers' },
                { name: 'Classes', path: '/programs' },
                { name: 'Pricing', path: '/membership' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-6 text-lg">Programs</h4>
            <ul className="space-y-4">
              {[
                'Bodybuilding',
                'CrossFit',
                'Yoga & Pilates',
                'HIIT Training',
                'Weight Loss',
              ].map((item) => (
                <li key={item}>
                  <Link to="/programs" className="text-gray-400 hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">📍</span>
                <span>123 Fitness Blvd, Gym City, GC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📞</span>
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✉️</span>
                <span>support@beastmode.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2024 BeastMode Gym. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
