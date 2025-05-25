import React, { useState, useEffect } from 'react';
import { Car, Eye, Users, TrendingUp, CheckCircle, ArrowRight, Menu, X, Phone, Mail, MapPin, Star, Navigation, BarChart3, Clock, MapIcon, Shield } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Te contactaremos pronto para discutir tu proyecto de análisis de tráfico vehicular.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-blue-500/20">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Nombre Completo</label>
          <input 
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-400 focus:outline-none transition-colors"
            placeholder="Tu nombre"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-400 focus:outline-none transition-colors"
            placeholder="tu@email.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Organización</label>
          <input 
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-400 focus:outline-none transition-colors"
            placeholder="Municipio, empresa o institución"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Descripción del Proyecto</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-400 focus:outline-none transition-colors resize-none"
            placeholder="Describe tu necesidad de análisis de tráfico vehicular..."
          />
        </div>
        
        <button 
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Solicitar Cotización
        </button>
      </div>
    </div>
  );
};

const VehicularTrafficLanding = ({ brandName = "SIMIV Estudios" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Ing. María González",
      company: "Municipalidad de San José",
      text: `Gracias a ${brandName} logramos reducir la congestión vehicular en un 35% en las principales arterias de la ciudad. Su análisis fue fundamental para nuestro plan de movilidad.`,
      rating: 5
    },
    {
      name: "Carlos Mendoza",
      company: "Ministerio de Transporte",
      text: "Los estudios de tráfico proporcionados fueron clave para la planificación de nuevas infraestructuras. Metodología rigurosa y resultados precisos.",
      rating: 5
    },
    {
      name: "Ana Rodríguez",
      company: "Constructora VialMax",
      text: "Identificamos patrones de flujo vehicular que no habíamos considerado. Sus recomendaciones optimizaron completamente nuestro proyecto vial.",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {brandName}
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="hover:text-blue-400 transition-colors">Inicio</button>
              <button onClick={() => scrollToSection('servicios')} className="hover:text-blue-400 transition-colors">Servicios</button>
              <button onClick={() => scrollToSection('testimonios')} className="hover:text-blue-400 transition-colors">Casos de Éxito</button>
              <button onClick={() => scrollToSection('contacto')} className="hover:text-blue-400 transition-colors">Contacto</button>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-blue-500/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('inicio')} className="block px-3 py-2 hover:bg-slate-700 rounded-md w-full text-left">Inicio</button>
              <button onClick={() => scrollToSection('servicios')} className="block px-3 py-2 hover:bg-slate-700 rounded-md w-full text-left">Servicios</button>
              <button onClick={() => scrollToSection('testimonios')} className="block px-3 py-2 hover:bg-slate-700 rounded-md w-full text-left">Casos de Éxito</button>
              <button onClick={() => scrollToSection('contacto')} className="block px-3 py-2 hover:bg-slate-700 rounded-md w-full text-left">Contacto</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full text-blue-300 text-sm mb-8 border border-blue-500/30">
              <Navigation className="w-4 h-4 mr-2" />
              Estudios de Tráfico Vehicular Profesionales
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Optimiza
              </span>
              <br />
              la Movilidad con
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Datos Precisos
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Especialistas en análisis de tráfico vehicular para municipios, constructoras y planificadores urbanos. 
              Estudios técnicos que transforman la movilidad de tu ciudad.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => scrollToSection('contacto')}
                className="group bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Solicitar Estudio
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="px-8 py-4 border-2 border-blue-400 hover:bg-blue-400/10 rounded-full text-lg font-semibold transition-all duration-300"
              >
                Ver Servicios
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">250+</div>
              <div className="text-slate-300">Estudios Realizados</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">15</div>
              <div className="text-slate-300">Años de Experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">50+</div>
              <div className="text-slate-300">Municipios Atendidos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-slate-300">Proyectos Exitosos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Nuestros Servicios
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Soluciones integrales de análisis de tráfico vehicular para mejorar la movilidad urbana
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-400/30 transition-colors">
                <BarChart3 className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Conteos Vehiculares</h3>
              <p className="text-slate-300 mb-6">
                Medición precisa del volumen de tráfico por tipo de vehículo, horarios y direcciones para análisis detallados de flujo.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Conteos automáticos 24/7</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Clasificación vehicular</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Análisis de patrones horarios</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-cyan-400/30 transition-colors">
                <Clock className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">Estudios de Velocidad</h3>
              <p className="text-slate-300 mb-6">
                Análisis de velocidades vehiculares para evaluar seguridad vial y cumplimiento de límites de velocidad.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Medición continua de velocidad</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Análisis estadístico V85</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Recomendaciones de seguridad</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-teal-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-teal-400/30 transition-colors">
                <Navigation className="w-8 h-8 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-teal-400">Estudios Origen-Destino</h3>
              <p className="text-slate-300 mb-6">
                Análisis de patrones de viaje para comprender la movilidad urbana y planificar infraestructuras eficientes.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Mapeo de rutas principales</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Análisis de demanda</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Matrices de viaje</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-400/30 transition-colors">
                <MapIcon className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Análisis de Intersecciones</h3>
              <p className="text-slate-300 mb-6">
                Evaluación detallada del funcionamiento de intersecciones para optimizar semáforos y mejorar el flujo vehicular.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Análisis de movimientos</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Optimización semafórica</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Estudios de capacidad</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-orange-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-400/30 transition-colors">
                <Shield className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Auditorías de Seguridad Vial</h3>
              <p className="text-slate-300 mb-6">
                Evaluación integral de la seguridad en vías urbanas y carreteras para prevenir accidentes de tráfico.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Identificación de puntos críticos</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Análisis de accidentalidad</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Medidas correctivas</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-pink-500/20 hover:border-pink-400/40 transition-all duration-300 group hover:transform hover:scale-105">
              <div className="bg-pink-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-pink-400/30 transition-colors">
                <TrendingUp className="w-8 h-8 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-pink-400">Modelación de Tráfico</h3>
              <p className="text-slate-300 mb-6">
                Simulación avanzada del comportamiento del tráfico para evaluar escenarios futuros y proyectos de infraestructura.
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Simulación microscópica</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Proyecciones futuras</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-400" />Evaluación de alternativas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Casos de Éxito
              </span>
            </h2>
            <p className="text-xl text-slate-300">
              Resultados reales de instituciones que confiaron en nuestros estudios
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-blue-500/20 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-xl text-slate-300 mb-6 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div>
                <h4 className="text-lg font-semibold text-blue-400">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-slate-400">
                  {testimonials[currentTestimonial].company}
                </p>
              </div>
            </div>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-blue-400' : 'bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/80">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ¿Quiénes Somos?
            </h2>
            <p className="text-xl text-slate-300 mb-4">
              Somos ingenieros especialistas en transporte y planificación urbana, con más de 15 años de experiencia en estudios de tráfico vehicular para el sector público y privado.
            </p>
            <ul className="space-y-2 text-slate-400 text-lg">
              <li className="flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-green-400" />Certificaciones internacionales</li>
              <li className="flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-green-400" />Tecnología de vanguardia</li>
              <li className="flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-green-400" />Metodologías probadas</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl border-4 border-blue-500/20 flex items-center justify-center">
              <Car className="w-32 h-32 text-blue-400" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-400 mb-2">¿Qué tipos de proyectos realizan?</h3>
              <p className="text-slate-300">Trabajamos con municipios, constructoras, desarrolladores inmobiliarios y consultoras en proyectos viales, urbanísticos y de transporte público.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-400 mb-2">¿Cuánto tiempo toma un estudio de tráfico?</h3>
              <p className="text-slate-300">Depende del alcance, pero típicamente entre 2-8 semanas desde el inicio de mediciones hasta la entrega del informe final.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-400 mb-2">¿Incluyen recomendaciones de mejora?</h3>
              <p className="text-slate-300">Sí, todos nuestros estudios incluyen análisis detallado y recomendaciones específicas para optimizar el tráfico vehicular.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                ¿Necesitas un Estudio de Tráfico?
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Contáctanos hoy y mejora la movilidad de tu proyecto con estudios técnicos profesionales
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-500/20 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Teléfono</h3>
                  <p className="text-slate-300">+56 2 2345 6789</p>
                  <p className="text-slate-400 text-sm">Lunes a Viernes, 7:00 - 17:00</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-cyan-500/20 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Email</h3>
                  <p className="text-slate-300">info@simivestudios.com</p>
                  <p className="text-slate-400 text-sm">Respuesta en menos de 24 horas</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-teal-500/20 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Oficina</h3>
                  <p className="text-slate-300">Av. Providencia 1234, Oficina 56</p>
                  <p className="text-slate-300">Santiago, Chile</p>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-blue-500/20 py-12 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Car className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  SIMIV Estudios
                </span>
              </div>
              <p className="text-slate-400">
                Expertos en estudios de tráfico vehicular y movilidad urbana en Costa Rica y Centroamérica.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Servicios</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Conteos Vehiculares</li>
                <li>Estudios de Velocidad</li>
                <li>Origen-Destino</li>
                <li>Auditorías de Seguridad Vial</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Contacto</h4>
              <ul className="space-y-2 text-slate-400">
                <li>+56 2 2345 6789</li>
                <li>info@simivestudios.com</li>
                <li>Av. Providencia 1234, Oficina 56, Santiago, Chile</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Enlaces</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#about" className="hover:text-blue-300">¿Quiénes Somos?</a></li>
                <li><a href="#servicios" className="hover:text-blue-300">Servicios</a></li>
                <li><a href="#testimonios" className="hover:text-blue-300">Casos de Éxito</a></li>
                <li><a href="#contacto" className="hover:text-blue-300">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} SIMIV Estudios. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VehicularTrafficLanding;