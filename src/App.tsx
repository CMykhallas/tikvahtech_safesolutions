import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  MessageCircle,
  Monitor,
  Shield,
  Wifi,
  Cloud,
  Lock,
  Camera,
  Wrench,
  Database,
  Printer,
  FileText,
  Globe,
  Palette,
  Shirt,
  Stamp,
  BookOpen,
  Share2,
  PenTool,
  ShoppingBag,
  Users,
  Sparkles,
  Briefcase,
  ChevronDown,
} from 'lucide-react';

const WHATSAPP_NUMBER = '258843675034';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-800 leading-tight">Tikvah Tech</h1>
                <p className="text-xs text-gray-500">& Safe Solutions, Lda</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {[
                { label: 'Consultorias', id: 'services' },
                { label: 'Serviços TI', id: 'services' },
                { label: 'CFTV/CCTV', id: 'services' },
                { label: 'Redes', id: 'services' },
                { label: 'Papelaria', id: 'services' },
                { label: 'Serigrafia', id: 'services' },
                { label: 'Uniformes', id: 'services' },
                { label: 'Web', id: 'services' },
                { label: 'Contato', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">COTAÇÃO GRÁTIS</span>
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-100">
              <nav className="flex flex-col gap-1 pt-4">
                {[
                  { label: 'Consultorias', id: 'services' },
                  { label: 'Serviços TI', id: 'services' },
                  { label: 'CFTV/CCTV', id: 'services' },
                  { label: 'Redes', id: 'services' },
                  { label: 'Papelaria', id: 'services' },
                  { label: 'Serigrafia', id: 'services' },
                  { label: 'Uniformes', id: 'services' },
                  { label: 'Web', id: 'services' },
                  { label: 'Contato', id: 'contact' },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.id)}
                    className="px-4 py-3 text-left text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-4 mt-2 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-full shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>COTAÇÃO GRÁTIS</span>
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-800">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20">
            <MapPin className="w-4 h-4" />
            <span>Cidade de Maputo - Moçambique</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            TI - CFTV - Redes - Papelaria
            <br />
            <span className="text-cyan-300">Serigrafia - Uniformes - Web</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
            Soluções Integradas e Funcionais em Maputo e Todo o País
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 max-w-5xl mx-auto">
            {[
              'Cotação grátis sem compromisso',
              'Entrega em todo o País',
              'Representantes em quase todas as províncias',
              'Atendimento PMEs, ONGs, Igrejas',
              'Suporte rápido e personalizado',
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3 text-white text-sm font-medium border border-white/20"
              >
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-left">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-green-500/25 hover:scale-105 transition-all"
            >
              <MessageCircle className="w-6 h-6" />
              <span>PEÇA COTAÇÃO GRÁTIS NO WhatsApp</span>
            </a>
            <button
              onClick={() => scrollToSection('services')}
              className="flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/20 transition-all"
            >
              <span>Ver Serviços</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </button>
          </div>

          {/* Phone */}
          <a
            href={`tel:+258843675034`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-lg font-medium">+258 84 367 5034</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-semibold mb-4">
              <Briefcase className="w-4 h-4" />
              <span>Nossos Serviços</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Soluções Completas Para O Seu Negócio
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços integrados, desde consultoria especializada até produção de uniformes personalizados.
            </p>
          </div>

          {/* Service Categories */}
          <div className="space-y-16">
            {/* Category 1: Consultorias */}
            <ServiceCategory
              title="Consultorias Especializadas"
              icon={<Lightbulb className="w-6 h-6" />}
              services={[
                {
                  icon: <Monitor className="w-8 h-8" />,
                  title: 'Consultoria em Tecnologia Informática',
                  description: 'Análise de infraestrutura, otimização de sistemas, planejamento tecnológico completo.',
                  message: 'Consultoria TI',
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: 'Consultoria em Segurança Electrónica',
                  description: 'Planejamento de sistemas de segurança, avaliação de riscos, soluções de CFTV.',
                  message: 'Segurança Electrónica',
                },
                {
                  icon: <Wifi className="w-8 h-8" />,
                  title: 'Consultoria em Redes',
                  description: 'Planejamento de redes Wi-Fi, infraestrutura de comunicação, segurança de redes.',
                  message: 'Redes',
                },
                {
                  icon: <Cloud className="w-8 h-8" />,
                  title: 'Consultoria em Cloud Computer',
                  description: 'Migração para cloud, soluções de armazenamento, backup em nuvem.',
                  message: 'Cloud',
                },
                {
                  icon: <Lock className="w-8 h-8" />,
                  title: 'Consultoria em Ciber-segurança',
                  description: 'Proteção de dados, firewall, prevenção de ataques, conformidade.',
                  message: 'Ciber-segurança',
                },
              ]}
            />

            {/* Category 2: Serviços TI */}
            <ServiceCategory
              title="Serviços de TI"
              icon={<Monitor className="w-6 h-6" />}
              services={[
                {
                  icon: <Camera className="w-8 h-8" />,
                  title: 'Gestão de Sistema CCTV',
                  description: 'Monitoramento 24h, manutenção de câmaras, configuração de DVR/NVR.',
                  message: 'CCTV',
                },
                {
                  icon: <Wrench className="w-8 h-8" />,
                  title: 'Suporte Informático',
                  description: 'Reparação de computadores, manutenção preventiva e corretiva, otimização.',
                  message: 'Suporte TI',
                },
                {
                  icon: <Database className="w-8 h-8" />,
                  title: 'Consultoria em Banco de Dados',
                  description: 'Gestão de databases, otimização de queries, segurança de dados, backup.',
                  message: 'Banco de Dados',
                },
              ]}
            />

            {/* Category 3: Papelaria & Impressão */}
            <ServiceCategory
              title="Papelaria & Impressão"
              icon={<Printer className="w-6 h-6" />}
              services={[
                {
                  icon: <FileText className="w-8 h-8" />,
                  title: 'Papelaria',
                  description: 'Cópias, impressões, encadernação, currículos, TCCs, trabalhos académicos.',
                  message: 'Papelaria',
                },
                {
                  icon: <Printer className="w-8 h-8" />,
                  title: 'Imprimaria',
                  description: 'Impressão de documentos, folhetos, cartazes, banners, material gráfico.',
                  message: 'Imprimaria',
                },
                {
                  icon: <Globe className="w-8 h-8" />,
                  title: 'Internet Café',
                  description: 'Internet de alta velocidade, acesso para pesquisas, jogos, downloads.',
                  message: 'Internet Café',
                },
              ]}
            />

            {/* Category 4: Serigrafia & Uniformes */}
            <ServiceCategory
              title="Serigrafia & Uniformes"
              icon={<Shirt className="w-6 h-6" />}
              services={[
                {
                  icon: <Palette className="w-8 h-8" />,
                  title: 'Serigrafia',
                  description: 'T-shirts, camisetas, cartões, folhetos, adesivos, material de branding.',
                  message: 'Serigrafia',
                },
                {
                  icon: <PenTool className="w-8 h-8" />,
                  title: 'Estampagem Profissional',
                  description: 'Estampa em T-shirts, bonés, mochilas, produtos personalizados.',
                  message: 'Estampagem',
                },
                {
                  icon: <Sparkles className="w-8 h-8" />,
                  title: 'Designer Gráfico',
                  description: 'Design de logos, banners, cartazes, material de marketing, identidade visual.',
                  message: 'Design Gráfico',
                },
                {
                  icon: <Shirt className="w-8 h-8" />,
                  title: 'Venda de T-shirts',
                  description: 'T-shirts de diversos modelos, cores e tamanhos, para eventos e uso pessoal.',
                  message: 'T-shirts',
                },
                {
                  icon: <ShoppingBag className="w-8 h-8" />,
                  title: 'Venda de Bonés',
                  description: 'Bonés de diversos modelos, cores e tamanhos, para eventos e uso pessoal.',
                  message: 'Bonés',
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: 'Fabrico de Uniformes',
                  description: 'Uniformes para empresas, escolas, igrejas, ONGs, eventos corporativos.',
                  message: 'Uniformes',
                },
                {
                  icon: <Briefcase className="w-8 h-8" />,
                  title: 'Equipamentos Desportivos',
                  description: 'Equipamentos para clubes, escolas, eventos desportivos, camisas de times.',
                  message: 'Equipamentos Desportivos',
                },
              ]}
            />

            {/* Category 5: Documentos Institucionais */}
            <ServiceCategory
              title="Documentos Institucionais"
              icon={<BookOpen className="w-6 h-6" />}
              services={[
                {
                  icon: <Stamp className="w-8 h-8" />,
                  title: 'Carimbos Institucionais',
                  description: 'Carimbos para empresas, instituições, profissionais, documentos.',
                  message: 'Carimbos',
                },
                {
                  icon: <BookOpen className="w-8 h-8" />,
                  title: 'Livros Contabilísticos',
                  description: 'Livros para contabilidade, notas fiscais, recibos, documentos financeiros.',
                  message: 'Livros Contabilísticos',
                },
                {
                  icon: <FileText className="w-8 h-8" />,
                  title: 'Livros Institucionais',
                  description: 'Livros para instituições, associações, ONGs, igrejas, eventos.',
                  message: 'Livros Institucionais',
                },
                {
                  icon: <Mail className="w-8 h-8" />,
                  title: 'Envelopes',
                  description: 'Envelopes personalizados para empresas, instituições, eventos, correspondências.',
                  message: 'Envelopes',
                },
              ]}
            />

            {/* Category 6: Digital & Web */}
            <ServiceCategory
              title="Digital & Web"
              icon={<Globe className="w-6 h-6" />}
              services={[
                {
                  icon: <Share2 className="w-8 h-8" />,
                  title: 'Gestão de Redes Sociais',
                  description: 'Marketing digital, conteúdo, engajamento, crescimento de seguidores.',
                  message: 'Redes Sociais',
                },
                {
                  icon: <Globe className="w-8 h-8" />,
                  title: 'Desenvolvimento Web',
                  description: 'Criação de sites, landing pages, e-commerce, hospedagem, domínio.',
                  message: 'Web',
                },
                {
                  icon: <Mail className="w-8 h-8" />,
                  title: 'E-mail Corporativo',
                  description: 'Email profissional com domínio da empresa, configuração, segurança.',
                  message: 'E-mail Corporativo',
                },
                {
                  icon: <Sparkles className="w-8 h-8" />,
                  title: 'Diversos',
                  description: 'Outros serviços personalizados, conforme necessidade do cliente.',
                  message: 'serviço diverso',
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-semibold mb-4">
              <Phone className="w-4 h-4" />
              <span>Informações de Contacto</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Fale Connosco
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estamos prontos para atender à sua necessidade. Entre em contacto e solicite uma cotação gratuita.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <ContactCard
              icon={<Mail className="w-8 h-8 text-blue-600" />}
              title="E-mail"
              lines={['info.tikvahtechsafesolutions@proton.me']}
            />
            <ContactCard
              icon={<MessageCircle className="w-8 h-8 text-green-600" />}
              title="WhatsApp"
              lines={['+258 84 367 5034']}
              ctaText="Cotação Grátis"
              ctaLink={WHATSAPP_LINK}
            />
            <ContactCard
              icon={<Phone className="w-8 h-8 text-blue-600" />}
              title="Telemóvel"
              lines={['+258 87 759 2980']}
            />
            <ContactCard
              icon={<Clock className="w-8 h-8 text-orange-500" />}
              title="Horário"
              lines={['Seg-Sex: 09:00 - 17:00', 'Sábado: 09:30 - 13:30', 'Dom/Feriados: Fechado']}
            />
            <ContactCard
              icon={<MapPin className="w-8 h-8 text-red-500" />}
              title="Escritórios"
              lines={['Cidade de Maputo', 'Representantes em todas as províncias', 'Entrega em todo o País']}
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Mais Que Ouvir Dizer, Aproxime e Saiba de Perto!
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Não hesite, peça a sua cotação ainda hoje.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-green-500/25 hover:scale-105 transition-all"
          >
            <MessageCircle className="w-7 h-7" />
            <span>PEÇA COTAÇÃO GRÁTIS NO WhatsApp</span>
          </a>

          <p className="mt-8 text-lg text-white/80 italic">
            "Tikvah Tech & Safe Solutions Lda" - Soluções integradas e funcionais
          </p>

          <div className="flex items-center justify-center gap-2 mt-6 text-white/70">
            <MapPin className="w-5 h-5" />
            <span>Cidade de Maputo - Moçambique</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* Logo & Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Tikvah Tech</h3>
                  <p className="text-sm text-gray-400">& Safe Solutions, Lda</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Empresa moçambicana especializada em soluções integradas de TI, segurança electrónica, papelaria, serigrafia e muito mais.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-3">
                <a href="mailto:info.tikvahtechsafesolutions@proton.me" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>info.tikvahtechsafesolutions@proton.me</span>
                </a>
                <a href="tel:+258843675034" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>+258 84 367 5034</span>
                </a>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span>Cidade de Maputo - Moçambique</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Facebook', href: 'https://www.facebook.com/hashtag/tikvah_techsafe_solutions' },
                  { name: 'Instagram', href: 'https://instagram.com/tikvahtechsafe' },
                  { name: 'LinkedIn', href: 'https://linkedin.com/company/tikvah-tech-safe-solutions' },
                  { name: 'TikTok', href: 'https://tiktok.com/@tikvahtechsafe' },
                  { name: 'Twitter', href: 'https://twitter.com/TikvahTechSafe' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-gray-500 text-sm">
              © 2026 Tikvah Tech & Safe Solutions, Lda. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Service Category Component
interface Service {
  icon: JSX.Element;
  title: string;
  description: string;
  message: string;
}

interface ServiceCategoryProps {
  title: string;
  icon: JSX.Element;
  services: Service[];
}

function ServiceCategory({ title, icon, services }: ServiceCategoryProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
}

// Service Card Component
function ServiceCard({ icon, title, description, message }: Service) {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
      <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
      <a
        href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Olá, quero cotação de ${message}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Cotação Grátis</span>
      </a>
    </div>
  );
}

// Contact Card Component
interface ContactCardProps {
  icon: JSX.Element;
  title: string;
  lines: string[];
  ctaText?: string;
  ctaLink?: string;
}

function ContactCard({ icon, title, lines, ctaText, ctaLink }: ContactCardProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
        {icon}
      </div>
      <h4 className="text-lg font-bold text-gray-900 mb-3">{title}</h4>
      <div className="space-y-1">
        {lines.map((line, index) => (
          <p key={index} className="text-gray-600 text-sm">
            {line}
          </p>
        ))}
      </div>
      {ctaText && ctaLink && (
        <a
          href={ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{ctaText}</span>
        </a>
      )}
    </div>
  );
}

// Lightbulb icon (not in lucide-react default)
function Lightbulb({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.636-6.364l.707.707M12 21a6 6 0 006-6c0-1.5-.5-2.9-1.4-4l-1.8-2.7a3 3 0 00-5.6 0L7.4 11A6 6 0 0012 21z" />
    </svg>
  );
}

export default App;
