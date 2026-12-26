import { motion } from 'framer-motion';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1 },
  }),
};

const floatAnimation = {
  y: [0, -8, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

const IMAGES = {
  logo: 'images/logo.jpg',
  hero: 'images/principal.jpg',
  blondeBack: 'images/foto5.jpg',
  brunetteFace: 'images/foto2.jpg',
  brunetteBack: 'images/foto4.jpg',
  blondeReals: 'images/galeria1.jpg',
  blackBob: 'images/foto4.jpg',
  smilingResult: 'images/unhas.jpg',
  salonFront: 'images/externo.jpg',
  salonInside: 'images/externo.jpg',
  thumb1:  'images/videos/tbvideo1.jpg',
  thumb2:  'images/videos/tbvideo2.jpg',
  thumb3:  'images/videos/tbvideo3.jpg',
  video1:  'images/videos/video1.mp4',
  video2:  'images/videos/video2.mp4',
  video3:  'images/videos/video3.mp4'
};

const REELS = [
  {
    title: 'Ruivo sublime',
    description: 'Uma transformação marcante, com brilho, profundidade e aquele ruivo elegante,',
    poster: IMAGES.thumb1,
    videoSrc: IMAGES.video1,
    link: IMAGES.video1
  },
  {
    title: 'Reel de transformação e rotina',
    description: 'Resultado, movimento e experiência real do salão.',
    poster: IMAGES.thumb2,
    videoSrc: IMAGES.video2,
    link: IMAGES.video2
  },
  {
    title: 'Reel real do Beauty Center',
    description: 'Mais movimento, prova social e presença visual da marca.',
    poster: IMAGES.thumb3,
    videoSrc: IMAGES.video3,
    link: IMAGES.video3
  }
];

export default function BeautyCenterLandingPage() {
  const [activeVideo, setActiveVideo] = useState(null);
  const whatsappNumber = '5568999818153';

  // Origem da visita (anúncio x orgânico) para provar de onde veio cada cliente.
  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get('utm_source') || '').toLowerCase();
  const utmMedium = (params.get('utm_medium') || '').toLowerCase();
  const utmCampaign = params.get('utm_campaign') || '';
  const isGoogleAd = params.has('gclid') || (utmSource.includes('google') && ['cpc','ppc','paid'].includes(utmMedium));
  const isMetaAd = params.has('fbclid') || ['instagram','facebook','meta'].some((n) => utmSource.includes(n));
  // Frase de abertura do jeito que uma cliente escreveria, mas que entrega a origem.
  const originLabel = isGoogleAd
    ? 'anuncio_google'
    : isMetaAd
      ? 'anuncio_instagram_facebook'
      : utmSource || 'site';
  const greeting = isGoogleAd
    ? 'Oi! Vi vocês no Google 😊'
    : isMetaAd
      ? 'Oi! Vi vocês no Instagram 😊'
      : 'Oi! 😊';

  const serviceMessages = {
    'Loiros & Morena Iluminada': 'Quero fazer loiro/morena iluminada, vocês têm horário essa semana?',
    'Cortes, Escova & Finalização': 'Quero cortar o cabelo/fazer escova, vocês têm horário essa semana?',
    'Produção & Transformação': 'Quero fazer uma produção, vocês têm horário essa semana?',
  };

  const buildWhatsAppLink = (service) => {
    const ask = serviceMessages[service] || 'Queria agendar um horário, vocês têm vaga essa semana?';
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`${greeting} ${ask}`)}`;
  };
  const whatsappLink = buildWhatsAppLink();

  // Evento de conversão para o Google Tag Manager (GTM-T8HN63X8).
  const trackWhatsAppClick = (service = 'geral') => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'whatsapp_click',
      service,
      origin: originLabel,
      utm_source: utmSource || undefined,
      utm_medium: utmMedium || undefined,
      utm_campaign: utmCampaign || undefined,
      gclid: params.get('gclid') || undefined,
    });
  };

  const highlights = [
    'Loiros de impacto e morena iluminada',
    'Cortes, finalização e escovas elegantes',
    'Make e produção para ocasiões especiais',
    'Ambiente sofisticado e acolhedor',
  ];

  const services = [
    {
      id: 'loiro',
      title: 'Loiros & Morena Iluminada',
      text: 'Loiro e morena iluminada em Rio Branco: técnicas personalizadas para iluminar, valorizar o rosto e entregar um visual sofisticado e moderno.',
      image: IMAGES.blondeBack,
    },
    {
      id: 'cortes',
      title: 'Cortes, Escova & Finalização',
      text: 'Corte de cabelo feminino, escova e finalização em Rio Branco: modelagens com movimento, brilho e acabamento elegante.',
      image: IMAGES.blackBob,
    },
    {
      id: 'producao',
      title: 'Produção & Transformação',
      text: 'Produção completa em Rio Branco para ocasiões especiais: resultados marcantes para quem quer sair do salão se sentindo poderosa.',
      image: IMAGES.brunetteFace,
    },
  ];

  const gallery = [
    { src: IMAGES.blondeReals, alt: 'Resultado loiro', label: 'Loiros reais' },
    { src: IMAGES.blondeBack, alt: 'Morena iluminada', label: 'Morena iluminada' },
    { src: IMAGES.blackBob, alt: 'Corte bob', label: 'Cortes modernos' },
    { src: IMAGES.smilingResult, alt: 'Unhas perfeitas', label: 'Unhas perfeitas' },
  ];

  return (
    <div className="min-h-screen bg-[#f4f0ea] text-[#221d1d]">
      <header className="sticky top-0 z-50 border-b border-[#ddcfc3]/80 bg-[#efe5d7]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="Logo Beauty Center" className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#d8c4ae] sm:h-14 sm:w-14" />
            <div>
              <p className="whitespace-nowrap text-base font-semibold tracking-wide sm:text-2xl">Beauty Center</p>
              <p className="whitespace-nowrap text-[11px] text-[#7d6b64] sm:text-sm">Rio Branco • AC</p>
            </div>
          </div>
          <nav className="flex gap-2.5 text-[11px] font-medium sm:gap-8 sm:text-sm">
            <a href="#servicos" className="transition hover:opacity-70">Serviços</a>
            <a href="#galeria"  className="transition hover:opacity-70">Galeria</a>
            <a href="#contato"  className="transition hover:opacity-70">Contato</a>
          </nav>
          <a
            href={whatsappLink}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noreferrer"
            className="whitespace-nowrap rounded-full bg-[#1a1717] px-3 py-2 text-center text-[11px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:px-5 sm:py-3 sm:text-sm"
          >
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Agendar no WhatsApp</span>
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute left-2 top-10 h-20 w-20 rounded-full bg-[#cfae8d]/40 blur-2xl sm:left-10 sm:top-20 sm:h-28 sm:w-28" />
        <div className="absolute right-2 top-8 h-24 w-24 rounded-full bg-[#b89262]/30 blur-3xl sm:right-16 sm:top-16 sm:h-36 sm:w-36" />

        <div className="mx-auto grid max-w-7xl grid-cols-[0.95fr_1.05fr]">
          <motion.div
            className="bg-[#d8c4ae] px-3 py-6 sm:px-6 sm:py-14 md:px-12 md:py-24 lg:px-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            custom={0}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7d665d] sm:text-sm sm:tracking-[0.35em]">Bem-vinda</p>
            <h1 className="mt-3 max-w-xl text-[23px] font-bold leading-[1.12] sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
              Resultados reais, atendimento premium e beleza que chama atenção.
            </h1>
            <p className="mt-3 max-w-lg text-[13px] leading-5 text-[#4f4541] sm:mt-6 sm:text-lg sm:leading-8">
              No Beauty Center, cada detalhe foi pensado para entregar uma experiência sofisticada,
              acolhedora e visualmente impecável — do ambiente ao resultado final.
            </p>
            <p className="mt-3 text-[11px] font-semibold text-[#4f4541] sm:mt-4 sm:text-sm">
              ★ 4,9 no Google · 61 avaliações de clientes em Rio Branco
            </p>
            <div className="mt-5 flex flex-row flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <a
                href={whatsappLink}
                onClick={() => trackWhatsAppClick()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#1a1717] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:px-7 sm:py-4 sm:text-base"
              >
                Quero meu horário
              </a>
              <a
                href="#galeria"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#9a7d61] px-4 py-2.5 text-[13px] font-semibold text-[#3d322f] transition duration-300 hover:-translate-y-1 hover:bg-white/40 sm:px-7 sm:py-4 sm:text-base"
              >
                Ver estilos
              </a>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5">
              <div>
                <p className="text-[9px] uppercase tracking-[0.12em] text-[#7d665d] sm:text-sm sm:tracking-[0.2em]">Atendimento</p>
                <p className="mt-1 text-[13px] font-semibold sm:text-lg">Segunda a sábado</p>
                <p className="text-[12px] text-[#5d504b] sm:text-base">08h às 18h</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.12em] text-[#7d665d] sm:text-sm sm:tracking-[0.2em]">Endereço</p>
                <p className="mt-1 text-[13px] font-semibold sm:text-lg">R. Áureliano Lopes, 229</p>
                <p className="text-[12px] text-[#5d504b] sm:text-base">Manoel Julião, Rio Branco - AC</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative min-h-[300px] bg-[#efe7dd] sm:min-h-[420px] md:min-h-[520px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            custom={1}
          >
            <img src={IMAGES.hero} alt="Resultado Beauty Center" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/10" />
            <motion.div
              className="absolute bottom-4 left-4 right-4 rounded-3xl bg-white/85 px-4 py-3 backdrop-blur shadow-xl sm:bottom-8 sm:left-8 sm:right-auto sm:px-6 sm:py-4"
              animate={floatAnimation}
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#8b6e57]">Beauty Center</p>
              <p className="mt-1 text-[13px] font-semibold sm:text-lg">Seu novo visual começa aqui.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-16 md:py-20">
        <div className="grid grid-cols-4 gap-3 sm:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              custom={index}
              whileHover={{ y: -6 }}
              className="text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#d7b9a7] text-base shadow-sm sm:h-16 sm:w-16 sm:text-2xl">
                ✦
              </div>
              <p className="mt-2 text-[12px] font-semibold leading-4 sm:mt-4 sm:text-lg sm:leading-normal">{item}</p>
              <p className="mt-1 text-[10px] leading-4 text-[#6d615b] sm:mt-2 sm:text-sm sm:leading-6">
                Atendimento com foco em técnica, beleza e experiência acolhedora.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="servicos" className="bg-[#e9dfd3] py-8 sm:py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div className="text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6e57]">Serviços</p>
            <h2 className="mt-2 text-xl font-bold sm:mt-4 sm:text-3xl md:text-4xl">Especialidades que transformam sua imagem</h2>
          </motion.div>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-6">
            {services.map((service, index) => (
              <motion.div
                id={service.id}
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={index}
                whileHover={{ y: -8, scale: 1.01 }}
                className="overflow-hidden bg-[#9b7852] text-white shadow-xl"
              >
                <img loading="lazy" src={service.image} alt={service.title} className="h-28 w-full object-cover transition duration-500 hover:scale-105 sm:h-72" />
                <div className="p-3 sm:p-6">
                  <h3 className="text-[13px] font-semibold leading-4 sm:text-2xl sm:leading-normal">{service.title}</h3>
                  <p className="mt-2 text-[11px] leading-4 text-white/90 sm:mt-4 sm:text-base sm:leading-7">{service.text}</p>
                  <a
                    href={buildWhatsAppLink(service.title)}
                    onClick={() => trackWhatsAppClick(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center justify-center rounded-full bg-white px-2 py-1.5 text-center text-[10px] font-semibold leading-tight text-[#3e2f23] shadow transition duration-300 hover:-translate-y-0.5 sm:mt-5 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    Garanta seu horário
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-16 md:py-24">
        <motion.div
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6e57]">Galeria</p>
            <h2 className="mt-2 text-xl font-bold sm:mt-4 sm:text-3xl md:text-4xl">Veja o Beauty Center em ação</h2>
          </div>
          <a
            href="https://www.instagram.com/beauty.rbr/"
            target="_blank"
            rel="noreferrer"
            className="whitespace-nowrap rounded-full border border-[#b79c86] px-4 py-2 text-center text-[13px] font-semibold text-[#3e3330] transition duration-300 hover:-translate-y-1 hover:bg-[#efe5d7] sm:px-6 sm:py-3 sm:text-base"
          >
            Ver Instagram
          </a>
        </motion.div>

        <div className="mt-6 grid grid-cols-4 gap-2 sm:mt-10 sm:gap-4">
          {gallery.map((image, index) => (
            <motion.div
              key={image.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={index}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-black/5"
            >
              <div className="relative h-36 overflow-hidden sm:h-80">
                <img loading="lazy" src={image.src} alt={image.alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-1.5 sm:p-4">
                  <span className="block rounded-full bg-white/90 px-1 py-0.5 text-center text-[8px] font-semibold uppercase leading-tight tracking-wide text-[#8f6559] sm:inline-flex sm:px-3 sm:py-1 sm:text-xs sm:tracking-[0.18em]">
                    {image.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-5">
          {REELS.map((video, index) => (
            <motion.div
              key={video.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={index}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-black/5"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="relative block aspect-[9/16] w-full overflow-hidden bg-black text-left"
              >
                <img loading="lazy" src={video.poster} alt={video.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/25" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1717] text-base text-white shadow-xl sm:h-20 sm:w-20 sm:text-3xl"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    &#9658;
                  </motion.div>
                </div>
              </button>
              <div className="p-3 sm:p-6">
                <h3 className="text-[13px] font-semibold leading-4 sm:text-xl sm:leading-normal">{video.title}</h3>
                <p className="mt-1.5 text-[11px] leading-4 text-[#6e5d57] sm:mt-3 sm:text-base sm:leading-normal">{video.description}</p>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="mt-3 inline-flex whitespace-nowrap rounded-full bg-[#1a1717] px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 sm:mt-5 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Abrir vídeo
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {activeVideo ? (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg font-bold text-[#221d1d]"
              >
                ×
              </button>
              <video
                key={activeVideo.link}
                src={activeVideo.videoSrc || activeVideo.link}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="aspect-[9/16] w-full object-cover"
              />
            </div>
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-24">
        <motion.div
          className="grid gap-8 grid-cols-[1.1fr_0.9fr] items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6e57]">Ambiente Beauty Center</p>
            <h2 className="mt-2 text-xl font-bold sm:mt-4 sm:text-3xl md:text-4xl">Um espaço bonito, elegante e pensado para você se sentir bem.</h2>
            <p className="mt-3 text-[13px] leading-5 text-[#6e5d57] sm:mt-4 sm:text-lg sm:leading-8">
              Além dos resultados, o Beauty Center entrega uma experiência sofisticada, com ambiente acolhedor,
              fachada marcante e estrutura moderna para tornar cada atendimento ainda mais especial.
            </p>
            <div className="mt-5 flex flex-row flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <a
                href={whatsappLink}
                onClick={() => trackWhatsAppClick()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#1a1717] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:px-7 sm:py-4 sm:text-base"
              >
                Agendar visita
              </a>
              <a
                href="https://www.instagram.com/beauty.rbr/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#9a7d61] px-4 py-2.5 text-[13px] font-semibold text-[#3d322f] transition duration-300 hover:-translate-y-1 hover:bg-white/40 sm:px-7 sm:py-4 sm:text-base"
              >
                Ver mais no Instagram
              </a>
            </div>
          </div>

          <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-black/5">
            <img loading="lazy" src={IMAGES.salonFront} alt="Ambiente externo do salão" className="h-full w-full object-cover" />
          </motion.div>
        </motion.div>
      </section>


      <section id="avaliacoes" className="mx-auto max-w-6xl px-3 py-8 sm:px-6 sm:py-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a67c52] sm:text-sm">Avaliações</p>
        <h2 className="mt-2 text-xl font-bold sm:mt-4 sm:text-3xl md:text-4xl">Quem já veio, recomenda</h2>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-6">
          <div className="rounded-[1.5rem] bg-[#242120] p-3 text-center text-white shadow-lg sm:p-8">
            <p className="text-3xl font-bold sm:text-6xl">4,9</p>
            <p className="mt-1 text-[#d9b890] sm:text-2xl">★★★★★</p>
            <p className="mt-1 text-[11px] leading-4 text-white/80 sm:mt-3 sm:text-base">61 avaliações no Google</p>
          </div>
          <figure className="col-span-2 rounded-[1.5rem] bg-white p-3 shadow-lg ring-1 ring-black/5 sm:p-8">
            <p className="text-[#a67c52] sm:text-xl">★★★★★</p>
            <blockquote className="mt-1 text-[13px] leading-5 sm:mt-3 sm:text-xl sm:leading-8">
              “Muito caprichosos, serviço com excelência! Parece alguém da própria família cuidando do que é nosso! Obrigada queridos!”
            </blockquote>
            <figcaption className="mt-2 text-[11px] font-semibold text-[#6d615b] sm:mt-4 sm:text-sm">Michele — avaliação no Google</figcaption>
          </figure>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Sal%C3%A3o+de+Beleza+Beauty+Center+R.+%C3%81ureliano+Lopes+229+Rio+Branco"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex whitespace-nowrap rounded-full border border-[#b79c86] px-4 py-2 text-[13px] font-semibold text-[#3e3330] transition duration-300 hover:-translate-y-1 hover:bg-[#efe5d7] sm:mt-6 sm:px-6 sm:py-3 sm:text-base"
        >
          Ver avaliações e como chegar
        </a>
      </section>

      <section id="faq" className="bg-[#e9dfd3] py-8 sm:py-16">
        <div className="mx-auto max-w-4xl px-3 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a67c52] sm:text-sm">Dúvidas frequentes</p>
          <h2 className="mt-2 text-xl font-bold sm:mt-4 sm:text-3xl md:text-4xl">Antes de agendar</h2>
          <div className="mt-6 space-y-2 sm:mt-10 sm:space-y-3">
            {[
              ['Preciso agendar ou posso só chegar?', 'O ideal é agendar pelo WhatsApp para garantir seu horário com a profissional certa para o seu serviço. Chama a gente e vemos o melhor dia para você.'],
              ['Vocês avaliam meu cabelo antes do loiro?', 'Sim. Antes de clarear, avaliamos a saúde e o histórico do seu cabelo para indicar o tom e a técnica mais seguros para o seu fio.'],
              ['Quanto custa o loiro / morena iluminada?', 'O valor depende do comprimento, da quantidade de cabelo e do resultado que você quer. Manda uma foto do seu cabelo no WhatsApp que passamos a avaliação.'],
              ['Onde fica o salão?', 'Na R. Áureliano Lopes, 229, Manoel Julião, em Rio Branco. Atendemos de segunda a sábado, das 08h às 18h.'],
              ['Quais serviços vocês fazem?', 'Loiros e morena iluminada, cortes, escova e finalização, produção completa para ocasiões especiais e unhas.'],
            ].map(([pergunta, resposta]) => (
              <details key={pergunta} className="rounded-2xl bg-white px-4 py-3 shadow ring-1 ring-black/5 sm:px-6 sm:py-4">
                <summary className="cursor-pointer text-[13px] font-semibold sm:text-base">{pergunta}</summary>
                <p className="mt-2 text-[12px] leading-5 text-[#6d615b] sm:text-base sm:leading-7">{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#242120] bg-[radial-gradient(circle_at_top_left,_rgba(175,137,94,0.28),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(175,137,94,0.2),_transparent_30%)] py-16 sm:py-20 text-white">
        <motion.div
          className="mx-auto max-w-4xl px-4 text-center sm:px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d9b890]">Contato</p>
          <h2 className="mt-3 text-[26px] font-bold leading-tight sm:mt-4 sm:text-3xl md:text-5xl">
            Você merece esse cuidado. Agende seu horário e viva a experiência Beauty Center.
          </h2>
          <a
            href={whatsappLink}
            onClick={() => trackWhatsAppClick()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-full bg-[#b89262] px-8 py-4 text-base font-semibold text-[#221d1d] shadow-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
          >
            Falar no WhatsApp
          </a>
        </motion.div>
      </section>

      <footer id="contato" className="bg-[#f4f0ea] py-8 sm:py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 px-3 sm:gap-8 sm:px-6 md:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <img src={IMAGES.logo} alt="Logo Beauty Center" className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#d8c4ae] sm:h-14 sm:w-14" />
              <p className="text-base font-semibold sm:text-2xl">Beauty Center</p>
            </div>
            <p className="mt-2 text-[11px] leading-4 text-[#6d615b] sm:mt-3 sm:text-base sm:leading-normal">Beleza, autoestima e cuidado com toque sofisticado.</p>
          </div>
          <div>
            <p className="text-[13px] font-semibold sm:text-lg">Contato</p>
            <p className="mt-2 text-[11px] leading-4 text-[#6d615b] sm:mt-3 sm:text-base sm:leading-normal">WhatsApp: <a href="tel:+5568999818153" className="font-semibold underline-offset-2 hover:underline">(68) 99981-8153</a></p>
            <p className="text-[11px] leading-4 text-[#6d615b] sm:text-base sm:leading-normal">Instagram: @beauty.rbr</p>
          </div>
          <div>
            <p className="text-[13px] font-semibold sm:text-lg">Endereço</p>
            <p className="mt-2 text-[11px] leading-4 text-[#6d615b] sm:mt-3 sm:text-base sm:leading-normal">R. Áureliano Lopes, 229</p>
            <p className="text-[11px] leading-4 text-[#6d615b] sm:text-base sm:leading-normal">Manoel Julião, Rio Branco - AC</p>
            <p className="text-[11px] leading-4 text-[#6d615b] sm:text-base sm:leading-normal">CEP 69918-414</p>
          </div>
        </div>
      </footer>

      <a
        href={whatsappLink}
        onClick={() => trackWhatsAppClick('flutuante')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#1faa55] px-4 py-3 text-sm font-semibold text-white shadow-2xl transition duration-300 hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:px-5"
      >
        <span aria-hidden="true" className="text-base leading-none">✆</span>
        Garanta seu horário
      </a>
    </div>
  );
}
