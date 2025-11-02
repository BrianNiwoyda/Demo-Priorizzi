import React, { useState } from 'react';

// --- ICONS ---
const MenuIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ArrowRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
);

const ServiceIcons = {
    Checkup: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 10L10 10" /></svg>,
    Consultoria: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    CFO: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
};


// --- MAIN APP ---
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ["A Priorizzi", "Soluções", "Clientes", "Contato"];

  return (
    <div className="bg-[#F0FDF4] font-sans">
      <style>{`
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-spin-slow {
            animation: spin 3s linear infinite;
        }
      `}</style>
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-emerald-700">PRIORIZZI®</h1>
            <p className="text-xs text-slate-500 -mt-1">A Saúde Financeira de Sua Empresa</p>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map(link => (
              <a href="#" key={link} className="text-slate-600 hover:text-emerald-700 transition-colors">{link}</a>
            ))}
          </nav>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden" aria-label="Abrir menu principal">
            <MenuIcon className="w-6 h-6 text-slate-700" />
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden absolute top-0 left-0 w-full bg-white shadow-lg z-50">
             <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold text-emerald-700">PRIORIZZI®</h1>
                </div>
                <button onClick={() => setIsMenuOpen(false)} aria-label="Fechar menu">
                    <CloseIcon className="w-6 h-6 text-slate-700" />
                </button>
            </div>
            <nav className="flex flex-col items-center space-y-4 py-8">
              {navLinks.map(link => (
                <a href="#" key={link} onClick={() => setIsMenuOpen(false)} className="text-lg text-slate-600 hover:text-emerald-700 transition-colors">{link}</a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-white pt-20 pb-24 overflow-hidden">
           <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=2070&auto=format&fit=crop" alt="Financial analysis with calculator and documents" className="w-full h-full object-cover opacity-20"/>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
           </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest">PRIORIZZI HEALTHCARE FINANCIAL MANAGEMENT</h2>
            <div className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-1 rounded-full mt-4">
              +500 EMPRESAS DE SAÚDE JÁ MULTIPLICARAM SEUS LUCROS
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mt-4 max-w-4xl mx-auto leading-tight">
              Pare de perder dinheiro: descubra onde estão os vazamentos financeiros da sua empresa de saúde
            </h1>
            <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">
              Você cuida dos pacientes, nós garantimos que sua empresa seja lucrativa e sustentável. Resultados comprovados em 90 dias ou menos.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="#" className="w-full sm:w-auto bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-700 transition-transform transform hover:scale-105 shadow-lg">
                Quero Multiplicar Meus Lucros Agora
              </a>
              <a href="#" className="w-full sm:w-auto text-emerald-700 font-bold py-3 px-8 rounded-lg hover:bg-emerald-50 transition-colors border-2 border-transparent hover:border-emerald-200">
                Ver Como Funciona (2 min)
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">3 Formas Comprovadas de Dobrar Seu Lucro</h2>
            <p className="text-lg text-slate-600 mt-4 max-w-3xl mx-auto">Escolha o caminho ideal para transformar sua empresa de saúde em uma máquina de gerar resultados previsíveis.</p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start gap-4">
                <ServiceIcons.Checkup />
                <h3 className="text-xl font-bold text-emerald-700">Check-up Financeiro Gratuito</h3>
                <p className="text-slate-600">Em apenas 48 horas, revelamos exatamente onde você está perdendo dinheiro e entregamos um plano de ação para recuperar até 30% de margem. Zero compromisso, resultados reais.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start gap-4">
                <ServiceIcons.Consultoria />
                <h3 className="text-xl font-bold text-emerald-700">Consultoria Estratégica Blindada</h3>
                <p className="text-slate-600">Implantamos sistemas à prova de falhas que eliminam desperdícios e maximizam seu lucro. Nossos clientes aumentam em média 47% sua rentabilidade nos primeiros 6 meses.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start gap-4">
                <ServiceIcons.CFO />
                <h3 className="text-xl font-bold text-emerald-700">CFO Terceirizado Saúde+</h3>
                <p className="text-slate-600">Tenha um diretor financeiro de elite sem os custos de um executivo interno. Você foca em salvar vidas, nós garantimos que seu negócio seja altamente lucrativo e previsível.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center">O Que Nossos Clientes Dizem</h2>
            <p className="text-lg text-slate-600 mt-4 text-center max-w-3xl mx-auto">Histórias reais de empresas de saúde que transformaram suas finanças com a nossa ajuda.</p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <p className="text-slate-700 italic text-lg relative before:content-['“'] before:absolute before:-top-4 before:-left-4 before:text-6xl before:text-emerald-200 before:font-serif">A Priorizzi transformou nossa gestão financeira. Em 6 meses, vimos um aumento de 40% na nossa lucratividade. Essencial para qualquer clínica que busca crescimento sustentável.</p>
                <div className="mt-6 flex items-center gap-4">
                  <img className="w-12 h-12 rounded-full object-cover bg-slate-300" src={`https://ui-avatars.com/api/?name=Carlos+Almeida&background=059669&color=fff`} alt="Dr. Carlos Almeida" />
                  <div>
                    <p className="font-bold text-slate-800">Dr. Carlos Almeida</p>
                    <p className="text-sm text-slate-500">Diretor, Clínica Coração Vital</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <p className="text-slate-700 italic text-lg relative before:content-['“'] before:absolute before:-top-4 before:-left-4 before:text-6xl before:text-emerald-200 before:font-serif">Tínhamos vazamentos financeiros que nem imaginávamos. O check-up gratuito da Priorizzi foi um divisor de águas. Hoje, temos total controle e previsibilidade sobre nossas finanças.</p>
                 <div className="mt-6 flex items-center gap-4">
                  <img className="w-12 h-12 rounded-full object-cover bg-slate-300" src={`https://ui-avatars.com/api/?name=Ana+Julia+Ferreira&background=059669&color=fff`} alt="Ana Júlia Ferreira" />
                  <div>
                    <p className="font-bold text-slate-800">Ana Júlia Ferreira</p>
                    <p className="text-sm text-slate-500">Administradora, Hospital Bem Estar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 relative overflow-hidden">
             <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" alt="Business meeting with charts" className="w-full h-full object-cover opacity-20"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#F0FDF4] via-[#F0FDF4]/80 to-[#F0FDF4]"></div>
           </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Pronto para Transformar Suas Finanças?</h2>
            <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">Não deixe mais dinheiro na mesa. Agende seu check-up financeiro gratuito hoje mesmo e descubra o potencial de lucro escondido em sua empresa.</p>
            <div className="mt-8">
              <a href="#" className="inline-block bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-700 transition-transform transform hover:scale-105 shadow-lg">
                Quero Multiplicar Meus Lucros Agora
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white">
        <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-emerald-400">PRIORIZZI®</h3>
            <p className="text-sm text-slate-400 -mt-1">A Saúde Financeira de Sua Empresa</p>
            <p className="text-slate-300 mt-4 max-w-md">Especialistas em gestão financeira para o setor da saúde, transformando números em decisões estratégicas que geram prosperidade.</p>
          </div>
          <div>
            <h4 className="font-bold tracking-wide uppercase text-slate-400 text-sm">Links Rápidos</h4>
            <ul className="mt-4 space-y-2">
              {navLinks.map(link => (
                  <li key={link}><a href="#" className="text-slate-300 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-wide uppercase text-slate-400 text-sm">Contato</h4>
            <ul className="mt-4 space-y-2 text-slate-300">
                <li><a href="mailto:contato@priorizzi.com.br" className="hover:text-white">contato@priorizzi.com.br</a></li>
                <li><a href="tel:+5511999999999" className="hover:text-white">+55 (11) 99999-9999</a></li>
                <li className="pt-2">
                    <a href="#" className="flex items-center gap-2 font-bold text-emerald-400 hover:text-emerald-300">
                        Fale Conosco <ArrowRightIcon className="w-4 h-4"/>
                    </a>
                </li>
            </ul>
          </div>
        </div>
        <div className="bg-slate-900 py-4">
            <p className="container mx-auto px-6 text-center text-sm text-slate-500">© 2025 Priorizzi. Todos os direitos reservados.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;