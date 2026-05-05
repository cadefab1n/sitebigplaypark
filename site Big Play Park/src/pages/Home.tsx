import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ArrowRight, MessageCircle, Calendar, Play, Users, Shield, Clock, Check, Gift, Camera, PlayCircle, Loader2, ArrowLeft, X } from "lucide-react";
import Mascot from "../components/Mascot";
import { bookingService } from "../services/db";
import { trackEvent } from "../lib/tracking";

const packages = [
  {
    id: "festa-45",
    name: "Festa dos Sonhos 45",
    description: "Ideal para reuniões íntimas e mágicas!",
    price: "5.446",
    priceOriginal: "7.780",
    guests: "45 Convidados",
    details: "30 Adultos + 15 Crianças",
    features: [
      "Decoração Completa Inclusa",
      "Buffet Completo",
      "Bebidas Não Alcoólicas à vontade",
      "Acesso ao Parque Liberado"
    ]
  },
  {
    id: "festa-90",
    name: "Festa dos Sonhos 90",
    description: "O tamanho perfeito para a maioria das famílias!",
    price: "10.493",
    priceOriginal: "14.990",
    guests: "90 Convidados",
    details: "60 Adultos + 30 Crianças",
    features: [
      "Decoração Completa Inclusa",
      "Buffet Completo Premium",
      "Bebidas Não Alcoólicas inclusas",
      "Acesso ao Parque Liberado"
    ]
  },
  {
    id: "festa-150",
    name: "Festa dos Sonhos 150",
    description: "Para quem quer convidar todo mundo!",
    price: "15.323",
    priceOriginal: "21.890",
    guests: "150 Convidados",
    details: "100 Adultos + 50 Crianças",
    features: [
      "Decoração Completa Temática",
      "Buffet Completo Mega",
      "Bebidas Não Alcoólicas inclusas",
      "Acesso ao Parque Liberado"
    ]
  },
  {
    id: "festa-225",
    name: "Super Inauguração 225",
    description: "A maior e melhor festa da cidade!",
    price: "18.585",
    priceOriginal: "26.550",
    guests: "225 Convidados",
    details: "150 Adultos + 75 Crianças",
    features: [
      "Melhor Custo-Benefício",
      "Festa Grande e Inesquecível",
      "Decoração e Buffet Máximos",
      "Acesso ao Parque Liberado"
    ]
  }
];

const salonPackages = [
  {
    id: "salao-45",
    name: "Salão 45 Convidados",
    capacity: "30 Adultos + 15 Crianças",
    prices: {
      weekday: { cash: "1.290", installment: "1.390" },
      weekend: { cash: "1.690", installment: "1.790" }
    }
  },
  {
    id: "salao-75",
    name: "Salão 75 Convidados",
    capacity: "50 Adultos + 25 Crianças",
    prices: {
      weekday: { cash: "1.690", installment: "1.790" },
      weekend: { cash: "2.090", installment: "2.190" }
    }
  },
  {
    id: "salao-115",
    name: "Salão 115 Convidados",
    capacity: "80 Adultos + 35 Crianças",
    prices: {
      weekday: { cash: "2.090", installment: "2.190" },
      weekend: { cash: "2.490", installment: "2.590" }
    }
  }
];

const availableImages = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];

const heroImage = `/park-${availableImages[0]}.jpeg`;
const galleryStartIndex = 1;

const galleryItems = availableImages.slice(galleryStartIndex, galleryStartIndex + 9).map((n, i) => ({
  id: i,
  category: ["Estrutura", "Festas", "Área Baby"][i % 3],
  image: `/park-${n}.jpeg`
}));

export default function Home() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  
  const navItems = [
    { name: "Início", href: "#hero" },
    { name: "Oferta", href: "#oferta" },
    { name: "Salão", href: "#salao" },
    { name: "Galeria", href: "#galeria" },
    { name: "RESERVAR", href: "#reservar", highlight: true, track: "Schedule" }
  ];

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    package: "festa-45",
    guests: 45,
    childName: "",
    childAge: "",
    theme: "",
    whatsapp: ""
  });

  const getPackagePrice = () => {
    const pkg = packages.find(p => p.id === formData.package);
    if (pkg) return parseInt(pkg.price.replace(".", ""));
    const salon = salonPackages.find(p => p.id === formData.package);
    return salon ? parseInt(salon.prices.weekday.cash.replace(".", "")) : 0;
  };

  const getPackageName = () => {
    const pkg = packages.find(p => p.id === formData.package);
    if (pkg) return pkg.name;
    const salon = salonPackages.find(p => p.id === formData.package);
    return salon ? salon.name : "";
  };

  const handleSelectPackage = (id: string, guests: number) => {
    setFormData({ ...formData, package: id, guests });
    const target = document.getElementById("reservar");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!formData.childName || !formData.whatsapp || !formData.date || !formData.time) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    setLoading(true);
    trackEvent('Contact', { content_name: 'Reserva Site' });
    try {
      const price = getPackagePrice();
      const packageName = getPackageName();
      
      await bookingService.create({
        childName: formData.childName,
        childAge: Number(formData.childAge),
        date: formData.date,
        timeSlot: formData.time,
        packageId: formData.package,
        guestCount: formData.guests,
        theme: formData.theme,
        whatsapp: formData.whatsapp,
        totalPrice: price
      });

      const message = `Olá! Gostaria de confirmar minha reserva para: *${packageName}*!%0A%0A*Detalhes:*%0A- Criança: ${formData.childName} (${formData.childAge} anos)%0A- Data: ${formData.date}%0A- Horário: ${formData.time}%0A- Tema: ${formData.theme}%0A%0AEstou aguardando o contato para confirmar os detalhes! ✨`;
      window.open(`https://wa.me/5521999998484?text=${message}`, '_blank');
      setStep(3);
    } catch (error: any) {
      console.error(error);
      alert("Ocorreu um erro ao processar sua reserva. Por favor, verifique os dados e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-x-hidden font-sans scroll-smooth">
      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[95] w-[95%] max-w-6xl">
        <div className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 md:px-10 md:py-4 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-2 border-white overflow-hidden">
          <div className="flex items-center">
            <img src="/Logo%20bigplay.png" alt="Big Play" className="h-10 md:h-14 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-10">
            {navItems.map(item => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => (item as any).track && trackEvent((item as any).track)}
                className={`text-xl lg:text-2xl font-display uppercase tracking-wider transition-all hover:scale-110 ${
                  item.highlight ? "bg-primary text-white px-8 py-3 rounded-full shadow-lg" : "text-dark"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
          <a 
            href="#reservar"
            onClick={() => trackEvent('Schedule')}
            className="md:hidden bg-primary text-white p-3 rounded-full shadow-lg"
          >
            <Calendar className="w-6 h-6" />
          </a>
        </div>
      </nav>

      {/* Massive Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 md:pt-48 overflow-visible">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Big Play Park Hero"
            className="w-full h-full object-cover object-bottom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-12 py-5 bg-secondary text-dark font-bold rounded-full mb-10 rotate-[-2deg] shadow-[10px_10px_0_white] border-4 border-white bubbly-shadow"
            >
              <span className="flex items-center gap-3 text-2xl font-display uppercase tracking-widest">
                <Star className="w-8 h-8 text-primary fill-primary" /> O MELHOR PARQUE E BUFFET!
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl lg:text-[7rem] text-dark font-display leading-[0.95] mb-12 tracking-tighter py-4"
            >
              A festa que seu filho <span className="text-primary italic">sonha!</span>
            </h1>

            <p className="text-2xl md:text-3xl text-gray-500 font-medium max-w-2xl lg:mx-0 mx-auto leading-relaxed mb-16">
              O maior parque de diversões indoor da região, agora com buffet completo e aluguel de salão. Tudo que você precisa em um só lugar!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
              <a 
                href="#reservar" 
                onClick={() => trackEvent('Schedule')}
                className="group relative px-16 py-8 bg-primary text-white rounded-full font-display text-3xl shadow-[0_20px_50px_rgba(255,107,156,0.4)] transition-all hover:scale-105"
              >
                RESERVAR AGORA
              </a>
              <a href="#galeria" onClick={() => trackEvent('ViewContent', { content_name: 'Galeria' })} className="flex items-center gap-4 text-2xl font-bold text-dark hover:text-primary transition-colors">
                <PlayCircle className="w-12 h-12" /> VER GALERIA
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative group w-full max-w-xl mx-auto lg:mx-0"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
            <div className="bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-[4rem] border-[12px] border-white shadow-2xl relative z-10 bubbly-shadow">
              <h3 className="text-3xl font-display text-dark mb-8 text-center uppercase tracking-widest">RESERVE JÁ! ⚡</h3>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-gray-400 uppercase ml-6 mb-2 block font-sans tracking-widest">Nome da Criança</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Pedro Silva"
                    className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-full text-xl font-bold focus:border-primary focus:bg-white transition-all shadow-inner font-sans"
                    value={formData.childName}
                    onChange={(e) => setFormData({...formData, childName: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-400 uppercase ml-6 mb-2 block font-sans tracking-widest">DATA</label>
                    <input 
                      type="date"
                      className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-full text-xl font-bold focus:border-primary focus:bg-white transition-all text-gray-500 shadow-inner font-sans"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-400 uppercase ml-6 mb-2 block font-sans tracking-widest">TURNO</label>
                    <select 
                      className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-full text-xl font-bold focus:border-primary focus:bg-white transition-all shadow-inner font-sans appearance-none"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                      <option value="">Turno...</option>
                      <option value="10:00">Manhã</option>
                      <option value="15:00">Tarde</option>
                      <option value="20:00">Noite</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-400 uppercase ml-6 mb-2 block font-sans">Pacote</label>
                  <select 
                    className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-full text-xl font-bold focus:border-primary focus:bg-white transition-all shadow-inner font-sans appearance-none"
                    value={formData.package}
                    onChange={(e) => setFormData({...formData, package: e.target.value})}
                  >
                    <optgroup label="Festa com Buffet">
                      {packages.map(p => <option key={p.id} value={p.id}>{p.guests}</option>)}
                    </optgroup>
                    <optgroup label="Aluguel Salão">
                      {salonPackages.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </optgroup>
                  </select>
                </div>
                <button 
                  onClick={() => {
                    trackEvent('Lead', { content_name: 'Formulario Rapido' });
                    const target = document.getElementById("reservar");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-8 bg-dark text-white rounded-full font-display text-3xl shadow-xl hover:bg-primary transition-all active:scale-95 flex items-center justify-center gap-4"
                >
                  CONTINUAR <ArrowRight className="w-8 h-8" />
                </button>
              </div>
              <div className="mt-8 flex justify-center">
                <Mascot className="w-32 h-32" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -bottom-20 -left-20 w-[40rem] h-[40rem] bg-accent/20 blur-3xl blob-shape animate-pulse" />
        <div className="absolute -top-20 -right-20 w-[40rem] h-[40rem] bg-primary/20 blur-3xl blob-shape animate-pulse" />
      </section>

      {/* Why Section */}
      <section className="py-20 md:py-40 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 overflow-visible">
          <div className="text-center mb-24 md:mb-32 overflow-visible">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display text-dark mb-10 leading-none py-8 px-4 whitespace-normal">
              Por que somos <br/>
              <span className="text-primary italic inline-block mt-4">Incríveis?</span>
            </h2>
            <p className="text-2xl md:text-3xl text-gray-500 font-medium max-w-4xl mx-auto leading-relaxed px-4">
              Tudo foi pensado para que você e sua família tenham a melhor experiência de suas vidas!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-20">
            {[
              { icon: <Shield className="w-16 h-16" />, color: "bg-primary", title: "MUITO SEGURO", desc: "Segurança total com monitores treinados para cuidar de cada detalhe da diversão." },
              { icon: <Users className="w-16 h-16" />, color: "bg-accent", title: "ÁREA BABY", desc: "Um cantinho exclusivo e seguro para os bem pequenos explorarem com carinho." },
              { icon: <Star className="w-16 h-16" />, color: "bg-info", title: "TEMAS ÚNICOS", desc: "Decorações personalizadas que transformam sonhos em uma realidade mágica!" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -20, rotate: idx % 2 === 0 ? 3 : -3 }}
                className="p-16 bg-white border-[12px] border-gray-50 rounded-[5rem] text-center hover:border-primary/20 transition-all shadow-2xl relative overflow-hidden group bubbly-shadow"
              >
                <div className={`w-36 h-36 ${item.color} blob-shape flex items-center justify-center text-white mx-auto mb-12 shadow-lg rotate-6 group-hover:rotate-12 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-5xl font-display text-dark mb-8 uppercase tracking-widest">{item.title}</h3>
                <p className="text-3xl text-gray-600 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="oferta" className="py-20 md:py-40 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-20 bg-rainbow-gradient opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20 md:mb-32">
            <span className="inline-block px-10 py-4 bg-accent/20 text-accent font-bold rounded-full mb-8 font-display text-2xl md:text-3xl rotate-[-2deg] border-4 border-white">
              OFERTA DE INAUGURAÇÃO! 📍
            </span>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display text-dark mb-10 leading-none py-4">A Festa dos Sonhos <br/><span className="text-primary underline decoration-secondary decoration-8">Tudo Incluso!</span></h2>
            <p className="text-2xl md:text-3xl text-gray-500 font-medium max-w-4xl mx-auto px-4">Vagas limitadas! Garanta já a data do seu filho com valores promocionais.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -10 }}
                className="relative flex flex-col p-10 rounded-[4rem] border-8 border-primary bg-white shadow-2xl bubbly-shadow"
              >
                <div className="mb-10 text-center">
                  <h3 className="text-3xl font-display text-dark mb-2 leading-tight h-20 flex items-center justify-center">{pkg.name}</h3>
                  <span className="text-3xl text-gray-400 line-through font-display">R$ {pkg.priceOriginal}</span>
                  <div className="flex flex-col items-center mt-2">
                    <span className="text-xl font-display text-primary uppercase">POR APENAS</span>
                    <span className="text-6xl font-display text-dark tracking-tighter text-stroke">R$ {pkg.price}</span>
                  </div>
                  <span className="inline-block text-xl text-gray-500 font-display uppercase tracking-widest mt-4 bg-secondary/20 px-6 py-2 rounded-full">{pkg.guests}</span>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  <div className="text-center pb-4 border-b-2 border-gray-100 mb-4">
                    <p className="text-lg font-bold text-primary italic">{pkg.details}</p>
                  </div>
                  {pkg.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3 text-lg font-bold text-gray-700">
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      {feat}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    trackEvent('AddToCart', { content_name: pkg.name });
                    handleSelectPackage(pkg.id, parseInt(pkg.guests));
                  }}
                  className="w-full py-6 bg-primary text-white rounded-full font-display text-2xl transition-all shadow-xl hover:scale-105"
                >
                  RESERVAR AGORA!
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Rental Section */}
      <section id="salao" className="py-20 md:py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20 md:mb-32">
            <span className="inline-block px-10 py-4 bg-primary/20 text-primary font-bold rounded-full mb-8 font-display text-2xl md:text-3xl rotate-[2deg] border-4 border-white">
              SÓ O ESPAÇO? TEMOS! 🏢
            </span>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display text-dark mb-10 leading-none py-4">Aluguel de <span className="text-accent underline decoration-secondary decoration-8">Salão</span></h2>
            <p className="text-2xl md:text-3xl text-gray-500 font-medium max-w-4xl mx-auto px-4">
              O espaço perfeito para sua festa, com toda a nossa estrutura de diversão!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
            {salonPackages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -10 }}
                className={`relative p-12 rounded-[5rem] border-[12px] bg-white shadow-2xl bubbly-shadow flex flex-col ${
                  idx === 1 ? "border-primary scale-105 z-10" : "border-gray-50"
                }`}
              >
                <div className="text-center mb-10">
                  <h3 className="text-4xl font-display text-dark mb-4">{pkg.name}</h3>
                  <p className="text-xl font-bold text-gray-400 uppercase tracking-widest bg-gray-50 py-2 rounded-full px-6">{pkg.capacity}</p>
                </div>

                <div className="space-y-10 flex-grow">
                  {/* Segunda a Quinta */}
                  <div className="bg-primary/5 p-8 rounded-[3rem] border-4 border-primary/10">
                    <h4 className="text-2xl font-display text-primary mb-4 text-center">SEGUNDA A QUINTA</h4>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-gray-500">À VISTA</span>
                      <span className="text-4xl font-display text-dark">R$ {pkg.prices.weekday.cash}</span>
                    </div>
                    <div className="flex justify-between items-center opacity-60">
                      <span className="text-md font-bold text-gray-400">PARCELADO</span>
                      <span className="text-2xl font-display text-dark">R$ {pkg.prices.weekday.installment}</span>
                    </div>
                  </div>

                  {/* Sexta a Domingo */}
                  <div className="bg-accent/5 p-8 rounded-[3rem] border-4 border-accent/10">
                    <h4 className="text-2xl font-display text-accent mb-4 text-center">SEXTA A DOMINGO</h4>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-gray-500">À VISTA</span>
                      <span className="text-4xl font-display text-dark">R$ {pkg.prices.weekend.cash}</span>
                    </div>
                    <div className="flex justify-between items-center opacity-60">
                      <span className="text-md font-bold text-gray-400">PARCELADO</span>
                      <span className="text-2xl font-display text-dark">R$ {pkg.prices.weekend.installment}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  {[
                    "Espaço Totalmente Climatizado",
                    "Acesso Ilimitado ao Park",
                    "Mesas e Cadeiras para Convidados",
                    "Cozinha com Freezer e Estrutura",
                    "Monitores Treinados no Park",
                    "Convites Digitais Personalizados"
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-3 text-lg font-bold text-gray-600">
                      <Check className="w-6 h-6 text-primary" /> {feat}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    trackEvent('AddToCart', { content_name: pkg.name });
                    handleSelectPackage(pkg.id, parseInt(pkg.capacity.match(/\d+/)?.[0] || "0") + parseInt(pkg.capacity.match(/\d+/g)?.[1] || "0"));
                  }}
                  className={`mt-12 py-8 rounded-[2rem] font-display text-2xl transition-all text-center shadow-lg hover:scale-105 w-full ${
                    idx === 1 ? "bg-primary text-white shadow-primary/30" : "bg-dark text-white shadow-dark/30"
                  }`}
                >
                  RESERVAR SALÃO
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 md:py-40 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 md:mb-32">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display text-dark mb-10 leading-tight">Um mundo de alegria!</h2>
            <p className="text-2xl md:text-3xl text-gray-500 font-medium px-4">Veja como a diversão acontece de verdade 📸✨</p>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 md:gap-12 space-y-8 md:space-y-12">
            {galleryItems.map((item, idx) => (
              <motion.div 
                key={item.id} 
                onClick={() => setSelectedImg(item.image)}
                whileHover={{ scale: 1.02 }}
                className={`group relative overflow-hidden rounded-[5rem] break-inside-avoid shadow-2xl border-[16px] border-white ${idx % 2 === 0 ? 'rotate-3' : '-rotate-3'} hover:rotate-0 transition-all cursor-zoom-in bubbly-shadow bg-white`}
              >
                <img src={item.image} alt="Gallery" className="w-full h-[700px] object-cover object-bottom transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 p-6 rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Camera className="w-12 h-12 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-32">
            <a 
              href="https://wa.me/5521999998484" 
              onClick={() => trackEvent('Contact', { content_name: 'WhatsApp Galeria' })}
              className="inline-block px-16 py-10 bg-accent text-white font-display text-4xl rounded-[4rem] shadow-2xl hover:scale-110 transition-transform bubbly-shadow"
            >
              QUERO VER MAIS FOTOS! 📱
            </a>
          </div>
        </div>
      </section>

      {/* Massive Booking Section */}
      <section id="reservar" className="py-40 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-[6rem] shadow-[0_40px_100px_rgba(255,77,77,0.15)] overflow-hidden border-[12px] border-white bubbly-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 bg-primary p-12 md:p-20 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-6xl md:text-7xl font-display mb-10 leading-tight">Escolha a <span className="text-secondary drop-shadow-lg">Data Mágica!</span></h2>
                  <p className="text-2xl font-medium opacity-90 mb-16 leading-relaxed">Preencha os dados e nossa equipe entrará em contato para confirmar tudo com você.</p>
                  
                  <div className="space-y-12">
                    {[
                      { i: <Calendar />, t: "Data & Horário" },
                      { i: <Gift />, t: "Aniversariante" },
                      { i: <MessageCircle />, t: "WhatsApp" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-8">
                        <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center text-3xl shadow-inner border-2 border-white/20">
                          {item.i}
                        </div>
                        <span className="text-3xl font-display uppercase tracking-widest">{item.t}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blob-shape -mr-40 -mt-40" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/20 blob-shape -ml-40 -mb-40" />
              </div>

              <div className="lg:col-span-3 p-12 md:p-20">
                <AnimatePresence mode="wait">
                  {step <= 2 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                      
                      {/* Package Selector */}
                      <div className="space-y-5">
                        <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">Qual o Pacote Salão/Festa?</label>
                        <select 
                          className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold appearance-none" 
                          value={formData.package} 
                          onChange={(e) => setFormData({...formData, package: e.target.value})}
                        >
                          <optgroup label="Festa dos Sonhos (Tudo Incluso)">
                            {packages.map(p => (
                              <option key={p.id} value={p.id}>{p.name} ({p.guests})</option>
                            ))}
                          </optgroup>
                          <optgroup label="Aluguel de Salão (Só o Espaço)">
                            {salonPackages.map(p => (
                              <option key={p.id} value={p.id}>{p.name} ({p.capacity})</option>
                            ))}
                          </optgroup>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-5">
                          <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">Qual a Data?</label>
                          <input type="date" className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                        </div>
                        <div className="space-y-5">
                          <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">Qual o Turno?</label>
                          <select className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold appearance-none" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}>
                            <option value="">Escolha...</option>
                            <option value="10:00">Manhã (10h-14h)</option>
                            <option value="15:00">Tarde (15h-19h)</option>
                            <option value="20:00">Noite (20h-00h)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-5">
                          <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">Nome da Criança</label>
                          <input type="text" placeholder="Ex: Pedro" className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold" value={formData.childName} onChange={(e) => setFormData({...formData, childName: e.target.value})} />
                        </div>
                        <div className="space-y-5">
                          <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">Idade</label>
                          <input type="number" placeholder="Ex: 5" className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold" value={formData.childAge} onChange={(e) => setFormData({...formData, childAge: e.target.value})} />
                        </div>
                      </div>

                      <div className="space-y-5">
                        <label className="text-2xl font-display text-gray-400 uppercase tracking-widest">WhatsApp de Contato</label>
                        <input type="tel" placeholder="(21) 99999-8484" className="w-full p-8 bg-gray-50 border-4 border-transparent rounded-[3rem] focus:border-primary focus:bg-white transition-all text-2xl font-bold" value={formData.whatsapp} onChange={(e) => setFormData({...formData, whatsapp: e.target.value})} />
                      </div>

                      <button onClick={handleSubmit} disabled={loading || !formData.date || !formData.childName || !formData.whatsapp} className="w-full py-10 bg-primary text-white rounded-[3rem] font-display text-4xl hover:scale-105 transition-transform shadow-2xl shadow-primary/30 flex items-center justify-center gap-6 disabled:opacity-50 bubbly-shadow">
                        {loading ? <Loader2 className="w-12 h-12 animate-spin" /> : <>ENVIAR E GARANTIR VAGA! <ArrowRight className="w-10 h-10" /></>}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20">
                      <div className="w-48 h-48 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-16 blob-shape">
                        <Gift className="w-24 h-24" />
                      </div>
                      <h3 className="text-6xl font-display text-dark mb-8">Pedido Enviado! ✨</h3>
                      <p className="text-3xl text-gray-500 font-medium mb-12 leading-relaxed">Oba! Recebemos sua mensagem. Já enviamos uma mensagem automática para você no WhatsApp!</p>
                      <button onClick={() => setStep(1)} className="px-16 py-8 bg-gray-100 text-gray-600 rounded-full font-display text-3xl">FAZER OUTRA RESERVA</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="py-32 bg-dark text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-4 bg-rainbow-gradient" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <img src="/Logo%20bigplay.png" alt="Big Play" className="h-48 w-auto mx-auto mb-20 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            <div>
              <h4 className="text-4xl font-display text-secondary mb-10 uppercase tracking-widest">Endereço</h4>
              <p className="text-2xl opacity-80 leading-relaxed font-medium">Av. Antônio Lira, 300<br/>2ª Andar - Tambaú<br/>João Pessoa, PB</p>
            </div>
            <div>
              <h4 className="text-4xl font-display text-primary mb-10 uppercase tracking-widest">Horário</h4>
              <p className="text-2xl opacity-80 leading-relaxed font-medium">Todos os dias<br/>10:00 - 22:00</p>
            </div>
            <div>
              <h4 className="text-4xl font-display text-accent mb-10 uppercase tracking-widest">Contato</h4>
              <a href="https://wa.me/5521999998484" className="text-2xl opacity-80 leading-relaxed font-medium hover:text-white transition-colors">(21) 99999-8484</a>
            </div>
          </div>
          <div className="mt-32 pt-20 border-t border-white/10 opacity-40 text-xl">
            © 2026 Big Play Park. Todos os direitos reservados.
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-20 cursor-zoom-out"
          >
            <button 
              className="absolute top-10 right-10 text-white hover:scale-125 transition-transform z-[110]"
              onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
            >
              <X className="w-16 h-16" />
            </button>
            <motion.img
              initial={{ scale: 0.8, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 2 }}
              src={selectedImg}
              className="max-w-full max-h-full rounded-[3rem] border-8 border-white shadow-2xl relative z-[105]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
