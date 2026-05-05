import { Link } from "react-router-dom";
import { Camera, Share2, Phone, Mail, MapPin } from "lucide-react";
import { trackEvent } from "../lib/tracking";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-32 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-8 bg-rainbow-gradient" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="mb-8 block group">
              <img 
                src="/Logo%20bigplay.png" 
                alt="Big Play" 
                className="h-28 w-auto group-hover:scale-110 transition-transform drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              />
            </Link>
            <p className="text-gray-400 font-medium text-lg leading-relaxed mb-8">
              Transformando festas em sonhos reais com muita diversão, segurança e carinho para sua família.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/sobre" className="hover:text-white transition-colors">Sobre Nós</Link></li>
              <li><Link to="/festas" className="hover:text-white transition-colors">Pacotes de Festas</Link></li>
              <li><Link to="/galeria" className="hover:text-white transition-colors">Galeria</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary" /> 
                <a 
                  href="https://wa.me/5521999998484" 
                  target="_blank" 
                  rel="noreferrer" 
                  onClick={() => trackEvent('Contact', { content_name: 'Footer WhatsApp' })}
                  className="hover:text-white transition-colors"
                >
                  (21) 99999-8484
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" /> 
                <span>Av. Antônio Lira, 300 - 2ª Andar - Tambaú, João Pessoa - PB, 58039-050</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Institucional</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li><Link to="/privacidade" className="hover:text-white transition-colors">Políticas de Privacidade</Link></li>
              <li><Link to="/termos" className="hover:text-white transition-colors">Termos de Uso</Link></li>
              <li><Link to="/trabalhe-conosco" className="hover:text-white transition-colors">Trabalhe Conosco</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Big Play Park. Todos os direitos reservados. Desenvolvido com ❤️</p>
        </div>
      </div>
    </footer>
  );
}
