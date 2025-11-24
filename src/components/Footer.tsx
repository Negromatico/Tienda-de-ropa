import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Shield } from 'lucide-react';
import { PaymentIcons } from './PaymentIcons';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Elegance Events
            </h3>
            <p className="text-sm">
              Tu destino para la ropa de eventos perfecta. Venta y alquiler de
              vestidos, trajes y accesorios para bodas, galas y ocasiones especiales.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/catalogo" className="hover:text-primary-400 transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="/alquiler" className="hover:text-primary-400 transition-colors">
                  Alquiler
                </a>
              </li>
              <li>
                <a href="/venta" className="hover:text-primary-400 transition-colors">
                  Venta
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Sobre Nosotros
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+57 300 123 4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@eleganceevents.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Bogotá, Colombia</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Síguenos
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-primary-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-white font-semibold mb-3 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Métodos de Pago Seguros
              </h4>
              <PaymentIcons />
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Compra Segura</h4>
              <p className="text-sm">
                Todas las transacciones están protegidas con encriptación SSL de 256 bits.
                Tu información está segura con nosotros.
              </p>
            </div>
          </div>
          <div className="text-center text-sm border-t border-gray-800 pt-6">
            <p>
              &copy; {new Date().getFullYear()} Elegance Events. Todos los derechos
              reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
