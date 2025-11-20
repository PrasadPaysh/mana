import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Mana Kalamkari</h3>
            <p className="text-sm text-primary-foreground/80">
              Authentic handcrafted Kalamkari clothing for the whole family.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/collections" className="hover:text-accent transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-accent transition-colors">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/collections/girls-dresses" className="hover:text-accent transition-colors">
                  Girls Dresses
                </Link>
              </li>
              <li>
                <Link to="/collections/boys-shirts" className="hover:text-accent transition-colors">
                  Boys Shirts
                </Link>
              </li>
              <li>
                <Link to="/collections/girls-shirts" className="hover:text-accent transition-colors">
                  Girls Shirts
                </Link>
              </li>
              <li>
                <Link to="/collections/boys-dresses" className="hover:text-accent transition-colors">
                  Boys Dresses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@manakalamkari.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; 2025 Mana Kalamkari. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
