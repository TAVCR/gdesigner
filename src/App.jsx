import React, { useState, useEffect } from 'react';
// Importamos los iconos
import { Printer, Image as ImageIcon, Palette, PenTool, Layout, Monitor, Globe } from 'lucide-react';

const App = () => {
  const [filter, setFilter] = useState('todos');
  const [lang, setLang] = useState('es');

  // --- SOLUCIÓN MÁGICA DE ESTILOS ---
  // Este pequeño bloque inyecta los estilos automáticamente al iniciar
  useEffect(() => {
    if (!document.querySelector('script[src="https://cdn.tailwindcss.com"]')) {
      const script = document.createElement('script');
      script.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(script);
    }
  }, []);
  // ----------------------------------

  const uiText = {
    es: {
      navTitle: "Portafolio Creativo",
      all: "Todo",
      logos: "Logotipos",
      banners: "Banners",
      savePdf: "Guardar PDF",
      headerTitle: "Demo de Diseño",
      headerSubtitle: "Identidad Corporativa & Publicidad Digital",
      portfolioYear: "Portafolio 2025", // CAMBIO: Año actualizado
      role: "Diseñador Gráfico",
      intro: "A continuación se presenta una selección de trabajos recientes. Esta colección destaca la capacidad de rediseño de marca (Logotipos) y la creación de piezas publicitarias de alto impacto (Banners), integrando técnicas manuales y nuevas tecnologías.",
      footer: "© 2025 Portafolio de Diseño. Todos los derechos reservados.", // CAMBIO: Año actualizado
      imgFallback: "Imagen no disponible",
      imgLabelLogo: "Imagen del Logo",
      imgLabelBanner: "Imagen del Banner"
    },
    en: {
      navTitle: "Creative Portfolio",
      all: "All",
      logos: "Logos",
      banners: "Banners",
      savePdf: "Save as PDF",
      headerTitle: "Design Demo",
      headerSubtitle: "Corporate Identity & Digital Advertising",
      portfolioYear: "Portfolio 2025", // CAMBIO: Año actualizado
      role: "Graphic Designer",
      intro: "Below is a selection of recent work. This collection highlights brand redesign capabilities (Logos) and the creation of high-impact advertising pieces (Banners), integrating manual techniques with new technologies.",
      footer: "© 2025 Design Portfolio. All rights reserved.", // CAMBIO: Año actualizado
      imgFallback: "Image not available",
      imgLabelLogo: "Logo Image",
      imgLabelBanner: "Banner Image"
    }
  };

  const projects = [
    {
      id: 1,
      title: { es: "Logotipo Boyero Barril", en: "Boyero Barril Logo" },
      category: "logo",
      type: { es: "Diseño Propio", en: "Original Design" },
      description: { 
        es: "Modernización de identidad visual. Enfoque en legibilidad y tradición.", 
        en: "Visual identity modernization. Focus on readability and tradition." 
      },
      image: "https://i.postimg.cc/3whN30WD/LOGO_BOYERO_BARRIL_(1).png",
      icon: <PenTool className="w-8 h-8 text-blue-600" />
    },
    {
      id: 2,
      title: { es: "Logotipo Antologías", en: "Antologías Logo" },
      category: "logo",
      type: { es: "Diseño Propio", en: "Original Design" },
      description: { 
        es: "Restauración y vectorización de marca clásica con temática musical.", 
        en: "Restoration and vectorization of a classic music-themed brand." 
      },
      image: "https://i.postimg.cc/JnYM8dsV/GUITARRA-ANTOLOGIAS-RECUPERADA.png",
      icon: <PenTool className="w-8 h-8 text-indigo-600" />
    },
    {
      id: 3,
      title: { es: "Concepto Retro Híbrido", en: "Hybrid Retro Concept" },
      category: "logo",
      type: { es: "Asistido por IA", en: "AI Assisted" },
      description: { 
        es: "Exploración de conceptos generativos estilo retro refinados para identidad visual.", 
        en: "Exploration of retro-style generative concepts refined for visual identity." 
      },
      image: "https://i.postimg.cc/SNTnSj6C/imagen-4.0-ultra-generate-preview-06-06_Create_a_retro_logo_.png",
      icon: <Monitor className="w-8 h-8 text-purple-600" />
    },
    {
      id: 7,
      title: { es: "Logotipo Aljime", en: "Aljime Logo" },
      category: "logo",
      type: { es: "Diseño Propio", en: "Original Design" },
      description: { 
        es: "Evolución completa de la marca. Diseño corporativo y limpio.", 
        en: "Complete brand evolution. Clean and corporate design." 
      },
      image: "https://i.postimg.cc/ZK9CHh10/ALJIME.png",
      icon: <PenTool className="w-8 h-8 text-emerald-600" />
    },
    {
      id: 4,
      title: { es: "Banner Campaña Spins", en: "Spins Campaign Banner" },
      category: "banner",
      type: { es: "Publicidad", en: "Advertising" },
      description: { 
        es: "Campaña de alto impacto visual para redes sociales y web.", 
        en: "High visual impact campaign for social media and web." 
      },
      image: "https://i.postimg.cc/3RsyHq2y/SPINS_01_NOV_(1).png",
      icon: <Layout className="w-8 h-8 text-orange-600" />
    },
    {
      id: 5,
      title: { es: "Banner Evento Jakamo", en: "Jakamo Event Banner" },
      category: "banner",
      type: { es: "Publicidad", en: "Advertising" },
      description: { 
        es: "Diseño promocional enfocado en conversión y presentación de artistas.", 
        en: "Promotional design focused on conversion and artist presentation." 
      },
      image: "https://i.postimg.cc/BbRYF01R/Copia_de_JAKAMO_BARCELO_ANNY_PICADO.png",
      icon: <Layout className="w-8 h-8 text-orange-600" />
    },
    {
      id: 6,
      title: { es: "Banner Music Avenue", en: "Music Avenue Banner" },
      category: "banner",
      type: { es: "Publicidad", en: "Advertising" },
      description: { 
        es: "Composición gráfica digital para campaña de temporada musical.", 
        en: "Digital graphic composition for musical season campaign." 
      },
      image: "https://i.postimg.cc/WpK4CxsL/MUSIC_AVENUE_PC_GEN.png",
      icon: <Layout className="w-8 h-8 text-orange-600" />
    },
    {
      id: 8,
      title: { es: "Banner Zumba Boyero", en: "Zumba Boyero Banner" },
      category: "banner",
      type: { es: "Publicidad", en: "Advertising" },
      description: { 
        es: "Diseño energético para promoción de evento de fitness y baile.", 
        en: "Energetic design for fitness and dance event promotion." 
      },
      image: "https://i.postimg.cc/q7G55S9C/ZUMBA_BOYERO.jpg",
      icon: <Layout className="w-8 h-8 text-orange-600" />
    }
  ];

  const filteredProjects = filter === 'todos' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const handlePrint = () => {
    window.print();
  };

  const t = uiText[lang];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-blue-200">
      
      {/* Controles de Navegación (No se imprimen) */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200 print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Palette className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold tracking-tight ml-2">{t.navTitle}</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
            {/* Toggle Idioma */}
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="mr-2 flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors border border-transparent hover:border-gray-300"
              title="Cambiar Idioma / Switch Language"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase ml-1">{lang}</span>
            </button>

            <div className="h-6 w-px bg-gray-300 mx-1 hidden sm:block"></div>

            <button 
              onClick={() => setFilter('todos')}
              className={`px-4 py-2 rounded-full transition-colors ${filter === 'todos' ? 'bg-gray-900 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {t.all}
            </button>
            <button 
              onClick={() => setFilter('logo')}
              className={`px-4 py-2 rounded-full transition-colors ${filter === 'logo' ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {t.logos}
            </button>
            <button 
              onClick={() => setFilter('banner')}
              className={`px-4 py-2 rounded-full transition-colors ${filter === 'banner' ? 'bg-orange-500 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {t.banners}
            </button>
          </div>

          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
          >
            <Printer className="w-4 h-4" />
            <span>{t.savePdf}</span>
          </button>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="max-w-5xl mx-auto bg-white shadow-xl my-8 p-8 md:p-12 print:shadow-none print:my-0 print:p-0 min-h-[29.7cm]">
        
        <header className="border-b-4 border-gray-900 pb-8 mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 uppercase tracking-tighter">
              {t.headerTitle}
            </h1>
            <p className="text-xl text-gray-500 font-light">
              {t.headerSubtitle}
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="font-bold text-gray-900">{t.portfolioYear}</p>
            <p className="text-sm text-gray-500">{t.role}</p>
          </div>
        </header>

        <div className="mb-12 print:mb-8">
          <p className="text-gray-600 leading-relaxed max-w-2xl text-lg">
            {t.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:grid-cols-2 print:gap-6">
          
          {filteredProjects.map((project) => (
            <article 
              key={project.id} 
              className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white break-inside-avoid"
            >
              <div className="aspect-video w-full bg-gray-100 flex flex-col items-center justify-center relative overflow-hidden border-b border-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title[lang]}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden absolute inset-0 flex-col items-center justify-center">
                   {project.icon}
                   <span className="mt-3 font-mono text-sm font-bold text-gray-500 uppercase tracking-widest opacity-70">
                     {project.category === 'logo' ? t.imgLabelLogo : t.imgLabelBanner}
                   </span>
                   <span className="text-xs text-gray-400 mt-2">{t.imgFallback}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className={`inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md mb-2 ${
                      project.type[lang].includes('IA') || project.type[lang].includes('AI') ? 'bg-purple-100 text-purple-700' : 
                      project.category === 'banner' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {project.type[lang]}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">
                      {project.title[lang]}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description[lang]}
                </p>
              </div>
            </article>
          ))}

        </div>

        <footer className="mt-16 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm print:mt-8">
          <p>{t.footer}</p>
        </footer>

      </main>

      <style>{`
        @media print {
          @page {
            /* CAMBIO: Margen físico de 2cm por página para evitar que el contenido se pegue al borde */
            margin: 2cm;
            size: auto;
          }
          body {
            background-color: white;
            -webkit-print-color-adjust: exact;
          }
          nav {
            display: none !important;
          }
          main {
            box-shadow: none !important;
            margin: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            /* Quitamos el padding extra del main porque ahora lo controla @page */
            padding: 0 !important;
          }
          article {
            break-inside: avoid;
            border: 1px solid #eee;
            /* Espacio extra de seguridad entre elementos */
            margin-bottom: 1cm;
          }
        }
      `}</style>
    </div>
  );
};

export default App;