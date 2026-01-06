
import React from 'react';
import { ShieldCheck, Star, Users, Award, MapPin, Phone, Mail, Instagram } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pb-20 bg-luxury">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
          alt="RL Imports Showroom" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury via-transparent to-luxury" />
        <div className="relative text-center z-10 px-4">
          <h2 className="text-gold-500 font-serif text-sm mb-4 tracking-[0.4em] uppercase">Nossa Essência</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">A RL IMPORTS</h1>
          <div className="h-1 w-24 bg-gold-500 mx-auto rounded-full" />
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-luxuryGray p-10 md:p-20 rounded-[3rem] border border-gold-500/10 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                Mais que uma loja, um destino para <span className="text-gold-500">entusiastas do extraordinário.</span>
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Fundada sob os pilares da integridade e paixão por engenharia de alta performance, a RL IMPORTS nasceu para redefinir a experiência de aquisição de veículos premium no Brasil. 
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Nossa curadoria é implacável: selecionamos apenas exemplares que contam uma história de cuidado, baixa quilometragem e exclusividade. Para nós, cada entrega é o início de um relacionamento duradouro baseado na confiança mútua.
              </p>
              <div className="flex gap-8 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">15+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Anos de Mercado</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">5k+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Sonhos Realizados</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">100%</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Procedência</p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gold-500/10 rounded-[2.5rem] blur-2xl group-hover:bg-gold-500/20 transition-all"></div>
              <img 
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop" 
                className="relative rounded-[2.5rem] border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Luxury Car Detail"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="text-center mb-20">
          <h2 className="text-gold-500 font-serif text-sm mb-4 tracking-[0.3em] uppercase">Por que nos escolher?</h2>
          <h3 className="text-4xl font-serif font-bold text-white">Os Pilares da RL Imports</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-gold-500/30 transition-all group">
            <div className="w-16 h-16 bg-gold-500 text-black rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
              <ShieldCheck size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Curadoria Rigorosa</h4>
            <p className="text-gray-500 leading-relaxed">Cada veículo em nosso estoque passa por uma inspeção de 150 pontos, garantindo que apenas o melhor chegue até você.</p>
          </div>

          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-gold-500/30 transition-all group">
            <div className="w-16 h-16 bg-gold-500 text-black rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
              <Star size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Experiência VIP</h4>
            <p className="text-gray-500 leading-relaxed">Atendimento personalizado com hora marcada, consultoria financeira e um concierge dedicado para sua comodidade.</p>
          </div>

          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-gold-500/30 transition-all group">
            <div className="w-16 h-16 bg-gold-500 text-black rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform">
              <Award size={32} />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Pós-Venda Premium</h4>
            <p className="text-gray-500 leading-relaxed">Não vendemos apenas carros, cuidamos do seu investimento. Suporte total em documentação e manutenção especializada.</p>
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="relative rounded-[3rem] overflow-hidden bg-black p-12 md:p-20 text-center border border-white/10">
          <img 
            src="https://images.unsplash.com/photo-1562141989-c5c79ac8f576?q=80&w=2070&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            alt="RL Imports Showroom"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Visite nosso Showroom</h2>
            <p className="text-gray-400 text-lg mb-10">
              Venha sentir a experiência de perto. Nosso espaço foi projetado para oferecer o máximo conforto enquanto você escolhe sua próxima conquista.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
               <div className="flex items-center justify-center gap-3 text-gold-500 font-bold bg-white/5 p-4 rounded-2xl border border-white/10">
                  <MapPin size={20} /> Av. Europa, 1200 - SP
               </div>
               <div className="flex items-center justify-center gap-3 text-gold-500 font-bold bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Instagram size={20} /> @rlimports_br
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
