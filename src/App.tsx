import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, Sparkles, ExternalLink, Calendar, Scissors, Bath, Heart, MapPin, Clock, ShieldCheck, Award, Stethoscope, Leaf, Home, CheckCircle2, Palette, Star, Droplet, Droplets, Smile, Sun, Flame, PlusCircle, Quote, ChevronDown, Mail, Facebook } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const BOOKING_URL = "https://bubblemuttspetgrooming.groomore.com/";
  const PHONE_NUMBER = "(918) 978-2622";
  const PHONE_TEL = "tel:9189782622";

  // Photo gallery data
  const photos = [
    {
      id: 1,
      title: "Gentle Grooming & Brushing",
      subtitle: "Happy dog receiving fresh coat styling",
      url: "https://cdn.imageurlgenerator.com/uploads/b38ab0d4-2c99-4772-8dc9-c942c3132701.jpg",
      alt: "Dog being groomed and brushed",
      className: "w-32 h-32 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full -top-14 sm:-top-12 md:-top-14 left-2 sm:left-4 lg:left-12 z-20 border-4 sm:border-8 border-white shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer",
      initialRotation: 0,
      tag: "Brushing & Styling",
    },
    {
      id: 2,
      title: "Warm Soapy Bubble Bath",
      subtitle: "Deep cleansing for cats and dogs",
      url: "https://cdn.imageurlgenerator.com/uploads/b6172a9e-14fc-496d-8714-efc6bf740c28.jpg",
      alt: "Dog enjoying a soapy bubble bath",
      className: "w-32 h-32 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-2xl sm:rounded-3xl top-auto -bottom-10 sm:bottom-auto sm:top-14 md:top-16 right-2 sm:right-8 lg:right-16 z-20 border-4 sm:border-8 border-white shadow-2xl rotate-6 hover:rotate-2 hover:scale-105 transition-all duration-300 cursor-pointer",
      initialRotation: 6,
      tag: "Suds & Scrub",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3FBFD] font-poppins text-slate-800 selection:bg-[#2FC6DE] selection:text-white overflow-x-hidden">
      
      {/* ----------------- HERO SECTION ----------------- */}
      <section className="relative min-h-screen bg-[#2FC6DE] text-white overflow-hidden pb-12 sm:pb-16">
        
        {/* ----------------- TOP NAV BAR ----------------- */}
      <header className="relative z-50 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 flex items-center justify-between">
        
        {/* LOGO MARK */}
        <motion.a 
          href="#"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-white rounded-full pr-3 py-1"
        >
          <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#2FC6DE] shadow-md group-hover:scale-110 transition-transform duration-300">
            {/* Bubble background ring */}
            <div className="absolute inset-0 rounded-full border-2 border-white/60 animate-ping opacity-25" />
            
            {/* Paw icon */}
            <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
              <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M6,13A2.5,2.5 0 0,1 3.5,10.5A2.5,2.5 0 0,1 6,8A2.5,2.5 0 0,1 8.5,10.5A2.5,2.5 0 0,1 6,13M18,13A2.5,2.5 0 0,1 15.5,10.5A2.5,2.5 0 0,1 18,8A2.5,2.5 0 0,1 20.5,10.5A2.5,2.5 0 0,1 18,13M8.5,16.5C8.5,15.1 10.1,14 12,14C13.9,14 15.5,15.1 15.5,16.5C15.5,17.9 13.9,19 12,19C10.1,19 8.5,17.9 8.5,16.5M12,12.5C8.7,12.5 6,14.3 6,16.5C6,18.7 8.7,20.5 12,20.5C15.3,20.5 18,18.7 18,16.5C18,14.3 15.3,12.5 12,12.5Z" />
            </svg>
          </div>

          <span className="font-anton text-2xl sm:text-3xl tracking-wide text-white uppercase drop-shadow-sm">
            Bubble Mutts
          </span>
        </motion.a>

        {/* RIGHT NAV ITEMS */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 sm:gap-6"
        >
          {/* Phone Number Link */}
          <a
            href={PHONE_TEL}
            className="hidden lg:flex items-center gap-2 font-semibold text-base tracking-wide hover:opacity-90 transition-opacity bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/20"
          >
            <Phone className="w-4 h-4 fill-white text-white" />
            <span>{PHONE_NUMBER}</span>
          </a>

          {/* Book Now Button */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-white text-white px-5 sm:px-7 py-2.5 rounded-full text-sm sm:text-base font-bold tracking-wider uppercase hover:bg-white hover:text-[#2FC6DE] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Book Now</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Circular Outline Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-label="Toggle Menu"
            className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </motion.div>
      </header>


      {/* ----------------- HERO BODY ----------------- */}
      <main className="relative min-h-[calc(100vh-96px)] flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-20">
        
        {/* SPARKLES ACCENTS */}
        <div className="absolute top-12 left-1/4 pointer-events-none z-10 hidden sm:block animate-pulse">
          <Sparkles className="w-8 h-8 text-white opacity-90 fill-white" />
        </div>
        <div className="absolute top-1/3 right-12 pointer-events-none z-10 animate-bounce duration-1000">
          <svg className="w-10 h-10 text-white fill-white" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
          </svg>
        </div>
        <div className="absolute bottom-40 left-8 pointer-events-none z-10 opacity-80 hidden md:block">
          <svg className="w-7 h-7 text-white fill-white" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
          </svg>
        </div>

        {/* HERO CONTAINER WITH BIG TEXT + PHOTO COLLAGE */}
        <div className="relative w-full my-auto py-8 sm:py-12 flex flex-col items-center justify-center">

          {/* MASSIVE BOLD HEADLINE */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full text-center select-none"
          >
            <h1 className="font-anton uppercase tracking-tighter text-white text-[20vw] sm:text-[18vw] md:text-[16vw] lg:text-[180px] xl:text-[210px] leading-[0.82] drop-shadow-lg text-center flex flex-col items-center justify-center">
              <span className="block transform hover:scale-[1.01] transition-transform duration-300">
                BUBBLE
              </span>
              <span className="block transform hover:scale-[1.01] transition-transform duration-300">
                MUTTS
              </span>
            </h1>

            {/* SUBHEADLINE TEXT */}
            <p className="font-sans font-medium text-white/90 text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-md md:max-w-xl mx-auto mt-4 sm:mt-6 mb-2 sm:mb-4 leading-relaxed drop-shadow-xs text-center">
              A calm, gentle grooming experience — because your pet's comfort comes first.
            </p>
          </motion.div>


          {/* 2 OVERLAPPING PHOTOS COLLAGE */}
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            
            {/* PHOTO 1: CIRCULAR CROPPED (LEFT) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className={`absolute pointer-events-auto ${photos[0].className}`}
              onClick={() => setActivePhoto(photos[0].id)}
            >
              <img 
                src={photos[0].url} 
                alt={photos[0].alt}
                className="w-full h-full object-cover rounded-full"
              />
              <div className="absolute inset-0 rounded-full ring-2 ring-white/50 ring-offset-2" />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md text-[#2FC6DE] text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                ✂️ Groom & Groom
              </div>
            </motion.div>

            {/* PHOTO 2: ROUNDED SQUARE TILTED RIGHT (TOP-RIGHT) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className={`absolute pointer-events-auto ${photos[1].className}`}
              onClick={() => setActivePhoto(photos[1].id)}
            >
              <img 
                src={photos[1].url} 
                alt={photos[1].alt}
                className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
              />
              <div className="absolute top-2 right-2 bg-white text-[#2FC6DE] text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                🫧 Soapy Bath
              </div>
            </motion.div>

          </div>

        </div>

        {/* PHONE QUICK BAR (MOBILE VISIBLE) */}
        <div className="lg:hidden w-full flex items-center justify-start pl-2 sm:pl-8 mt-4 sm:mt-6 z-40">
          <a
            href={PHONE_TEL}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-full border border-white/30 hover:bg-white/30 transition-colors shadow-md"
          >
            <Phone className="w-4 h-4 fill-white text-white" />
            <span>Call Us: {PHONE_NUMBER}</span>
          </a>
        </div>


        {/* BOTTOM RIGHT: ROTATING CIRCULAR BADGE ("SCROLL TO LEARN MORE") */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="absolute bottom-6 sm:bottom-10 right-4 sm:right-8 z-40"
        >
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
            
            {/* ROTATING TEXT CIRCLE */}
            <div className="absolute inset-0 w-full h-full animate-spin-slow">
              <svg className="w-full h-full text-white" viewBox="0 0 100 100">
                <path
                  id="textPathCircle"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text fill="white" fontSize="8.5" fontWeight="700" letterSpacing="2.2" className="uppercase font-poppins">
                  <textPath href="#textPathCircle" startOffset="0%">
                    SCROLL TO LEARN MORE • BUBBLE MUTTS •
                  </textPath>
                </text>
              </svg>
            </div>

            {/* CENTER PAW ICON (STATIONARY / GLOWING) */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/80 bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-inner">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white" viewBox="0 0 24 24">
                <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M6,13A2.5,2.5 0 0,1 3.5,10.5A2.5,2.5 0 0,1 6,8A2.5,2.5 0 0,1 8.5,10.5A2.5,2.5 0 0,1 6,13M18,13A2.5,2.5 0 0,1 15.5,10.5A2.5,2.5 0 0,1 18,8A2.5,2.5 0 0,1 20.5,10.5A2.5,2.5 0 0,1 18,13M8.5,16.5C8.5,15.1 10.1,14 12,14C13.9,14 15.5,15.1 15.5,16.5C15.5,17.9 13.9,19 12,19C10.1,19 8.5,17.9 8.5,16.5M12,12.5C8.7,12.5 6,14.3 6,16.5C6,18.7 8.7,20.5 12,20.5C15.3,20.5 18,18.7 18,16.5C18,14.3 15.3,12.5 12,12.5Z" />
              </svg>
            </div>

          </div>
        </motion.div>

      </main>


      {/* ----------------- BOTTOM DECORATIVE SOAP BUBBLE SPLASH ----------------- */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none z-30 leading-none">
        
        {/* FLOATING EXTRA BUBBLE CIRCLES */}
        <div className="absolute bottom-6 left-12 w-6 h-6 rounded-full border-2 border-white/70 bg-white/20 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-12 left-1/4 w-10 h-10 rounded-full border-2 border-white/80 bg-white/30 backdrop-blur-xs" />
        <div className="absolute bottom-8 right-1/3 w-8 h-8 rounded-full border-2 border-white/70 bg-white/20" />
        <div className="absolute bottom-16 right-20 w-12 h-12 rounded-full border-2 border-white/80 bg-white/25 hidden sm:block" />

        {/* ORGANIC BUBBLE SUDS SPLASH SVG */}
        <svg 
          className="relative block w-full h-16 sm:h-24 md:h-28 text-[#F3FBFD] fill-current" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
        >
          <path d="M0,60 C40,90 80,10 140,50 C200,90 260,20 320,60 C380,100 440,30 500,70 C560,110 620,20 680,60 C740,100 800,40 860,80 C920,120 980,30 1040,70 C1100,110 1160,20 1220,60 C1280,100 1340,40 1400,70 L1440,80 L1440,120 L0,120 Z" />
        </svg>
      </div>

      </section>


      {/* ----------------- CREDIBILITY / TRUST SECTION ----------------- */}
      <section className="relative bg-[#F3FBFD] text-[#1F2A33] py-16 sm:py-24 md:py-28 px-4 sm:px-8 overflow-hidden">
        
        {/* SUBTLE BACKGROUND DECORATIVE ACCENTS */}
        <div className="absolute top-12 left-8 w-24 h-24 rounded-full bg-[#2FC6DE]/10 border border-[#2FC6DE]/20 pointer-events-none blur-xs" />
        <div className="absolute bottom-12 right-12 w-36 h-36 rounded-full bg-[#2FC6DE]/10 border border-[#2FC6DE]/20 pointer-events-none blur-xs" />
        <div className="absolute top-1/3 right-8 pointer-events-none opacity-40 hidden sm:block">
          <Sparkles className="w-8 h-8 text-[#2FC6DE]" />
        </div>
        <div className="absolute bottom-1/4 left-10 pointer-events-none opacity-30 hidden sm:block">
          <svg className="w-6 h-6 text-[#2FC6DE] fill-[#2FC6DE]" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: GROOMER PHOTO & BADGE */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[28px] overflow-hidden shadow-2xl border-4 sm:border-8 border-white bg-white group">
                <img 
                  src="https://cdn.imageurlgenerator.com/uploads/81daf11f-5814-46bc-9334-d76d17f4c0b0.jpg" 
                  alt="Professional groomer gently caring for a dog" 
                  className="w-full h-[360px] sm:h-[440px] md:h-[480px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* OVERLAID PILL BADGE TOP-LEFT */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/95 backdrop-blur-md text-[#2FC6DE] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-lg border border-[#2FC6DE]/20 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#2FC6DE]" />
                  <span>Certified & Caring</span>
                </div>

                {/* BOTTOM FLOATING CORNER BADGE */}
                <div className="absolute bottom-4 right-4 bg-[#2FC6DE] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-2xl shadow-lg flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Low-Stress Salon</span>
                </div>
              </div>

              {/* BACKDROP DECORATIVE ACCENT RING */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-[28px] border-2 border-dashed border-[#2FC6DE]/40 -z-10 pointer-events-none hidden sm:block" />
            </motion.div>

            {/* RIGHT COLUMN: CONTENT & BADGES */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* EYEBROW */}
              <div className="inline-flex items-center gap-2 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-widest bg-[#2FC6DE]/10 px-3.5 py-1.5 rounded-full mb-4 border border-[#2FC6DE]/20">
                <Sparkles className="w-4 h-4 fill-[#2FC6DE]" />
                <span>WHY PET PARENTS TRUST US</span>
              </div>

              {/* HEADLINE */}
              <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] mb-5 leading-[1.1]">
                Grooming With a Gentle Touch
              </h2>

              {/* PARAGRAPH */}
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-medium">
                Led by a former veterinary technician with over 15 years of professional grooming experience, Bubble Mutts is a small, family-run shop built around one goal: a calm, low-stress experience for every dog and cat who walks through our door.
              </p>

              {/* GRID OF 4 CREDIBILITY BADGES */}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 w-full mb-8">
                
                {/* BADGE 1 */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-[#1F2A33] text-xs sm:text-sm leading-snug">
                    Former Veterinary Technician
                  </span>
                </motion.div>

                {/* BADGE 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-[#1F2A33] text-xs sm:text-sm leading-snug">
                    15+ Years Experience
                  </span>
                </motion.div>

                {/* BADGE 3 */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-[#1F2A33] text-xs sm:text-sm leading-snug">
                    Low-Stress, Gentle Approach
                  </span>
                </motion.div>

                {/* BADGE 4 */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Home className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-[#1F2A33] text-xs sm:text-sm leading-snug">
                    Family Owned & Operated
                  </span>
                </motion.div>

              </div>

              {/* BOOK NOW CTA BUTTON */}
              <motion.a
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2FC6DE] hover:bg-[#25b1c7] text-white font-bold text-sm sm:text-base uppercase tracking-wider px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Book Now</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>

            </motion.div>

          </div>
        </div>

      </section>


      {/* ----------------- SERVICES OVERVIEW SECTION ----------------- */}
      <section id="services" className="relative bg-white text-[#1F2A33] py-16 sm:py-24 px-4 sm:px-8 border-t border-slate-100/80 overflow-hidden">
        
        {/* SUBTLE BACKGROUND DECORATIVE BUBBLES & SPARKLES */}
        <div className="absolute top-10 right-10 w-28 h-28 rounded-full bg-[#2FC6DE]/5 border border-[#2FC6DE]/10 pointer-events-none" />
        <div className="absolute bottom-16 left-8 w-32 h-32 rounded-full bg-[#2FC6DE]/5 border border-[#2FC6DE]/10 pointer-events-none" />
        <div className="absolute top-1/4 left-12 pointer-events-none opacity-30 hidden sm:block">
          <Sparkles className="w-7 h-7 text-[#2FC6DE]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* HEADER (CENTERED) */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 flex flex-col items-center"
          >
            {/* EYEBROW */}
            <div className="inline-flex items-center gap-2 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-widest bg-[#2FC6DE]/10 px-4 py-1.5 rounded-full mb-3 border border-[#2FC6DE]/20">
              <Sparkles className="w-4 h-4 fill-[#2FC6DE]" />
              <span>OUR SERVICES</span>
            </div>

            {/* HEADLINE */}
            <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] mb-4 leading-[1.1]">
              Something for Every Coat & Character
            </h2>

            {/* SUBTEXT */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
              From breed-specific cuts to spa-day extras, every service is tailored to your pet's comfort.
            </p>
          </motion.div>


          {/* 6 SERVICE CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            
            {/* CARD 1: FULL GROOMING */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://cdn.imageurlgenerator.com/uploads/5dcf0c6c-03d0-47f6-8744-0a6083ab76a3.jpg" 
                    alt="Full Grooming" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Scissors className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Full Grooming
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    Breed-specific cuts and care, tailored to your dog's coat and size — from Poodles to Great Pyrenees.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  Starting at $55
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>


            {/* CARD 2: BATH & BASIC */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://cdn.imageurlgenerator.com/uploads/3ce45a3b-ecd9-43e3-abfd-fbdb3d890b97.jpg" 
                    alt="Bath & Basic" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Bath className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Bath & Basic
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    A refreshing bath, blow-dry, ear cleaning, and nail trim — perfect between full grooms.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  Starting at $35
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>


            {/* CARD 3: CAT GROOMING */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600" 
                    alt="Cat Grooming" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Heart className="w-5 h-5 fill-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Cat Grooming
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    Gentle bathing and tidy-ups designed just for cats, including lion cuts and de-matting care.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  Starting at $100
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>


            {/* CARD 4: CREATIVE COLOR */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://cdn.imageurlgenerator.com/uploads/54e1cb1d-847c-4d72-a92d-060d56093352.jpg" 
                    alt="Creative Color" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Palette className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Creative Color
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    Fun, vibrant, pet-safe color designs — from peekaboo tails to rainbow ears.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  Starting at $40
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>


            {/* CARD 5: SPECIALTY & SHOW GROOMING */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://cdn.imageurlgenerator.com/uploads/6528b596-0b24-4e56-ae81-eb7a861a9047.jpg" 
                    alt="Specialty & Show Grooming" 
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Star className="w-5 h-5 fill-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Specialty & Show Grooming
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    Hand-scissor and hand-stripping techniques for show-ring quality results.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  From $75/hr
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>


            {/* CARD 6: PUPPY'S FIRST GROOM */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 border-t-4 border-t-[#2FC6DE] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img 
                    src="https://cdn.imageurlgenerator.com/uploads/0ef85777-edfb-410a-b312-8dfaebb086a0.jpg" 
                    alt="Puppy's First Groom" 
                    className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* ICON OVERLAY BADGE */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center shadow-md border-2 border-white">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#1F2A33] mb-2">
                    Puppy's First Groom
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    A gentle introduction to grooming for puppies under 3 months old.
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100/80 flex items-center justify-between">
                <span className="font-bold text-[#2FC6DE] text-base sm:text-lg">
                  Starting at $45
                </span>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-400 group-hover:text-[#2FC6DE] transition-colors flex items-center gap-1"
                >
                  Book <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>

          </div>


          {/* BOTTOM BUTTONS (CENTERED) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* PRIMARY BUTTON */}
            <a
              href="#pricing"
              className="w-full sm:w-auto text-center bg-[#2FC6DE] hover:bg-[#25b1c7] text-white font-bold text-sm sm:text-base uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              View Full Price List
            </a>

            {/* SECONDARY OUTLINE BUTTON */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center border-2 border-[#2FC6DE] text-[#2FC6DE] hover:bg-[#2FC6DE] hover:text-white font-bold text-sm sm:text-base uppercase tracking-wider px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              <span>Book Now</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

        </div>

      </section>


      {/* ----------------- SPECIALTY SPOTLIGHT SECTION ----------------- */}
      <section className="relative bg-[#1F2A33] text-white py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
        
        {/* SUBTLE BACKGROUND DECORATIVE ACCENTS */}
        <div className="absolute top-12 left-8 w-32 h-32 rounded-full bg-[#2FC6DE]/10 border border-[#2FC6DE]/20 pointer-events-none blur-xs" />
        <div className="absolute bottom-12 right-12 w-40 h-40 rounded-full bg-[#2FC6DE]/10 border border-[#2FC6DE]/20 pointer-events-none blur-xs" />
        <div className="absolute top-1/3 right-10 pointer-events-none opacity-30 hidden sm:block">
          <Sparkles className="w-8 h-8 text-[#2FC6DE]" />
        </div>
        <div className="absolute bottom-1/4 left-10 pointer-events-none opacity-20 hidden sm:block">
          <Scissors className="w-10 h-10 text-[#2FC6DE]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: TEXT CONTENT & OFFERINGS */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* PILL BADGE */}
              <div className="inline-flex items-center gap-2 bg-[#2FC6DE] text-[#1F2A33] font-black text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full mb-6 shadow-md">
                <Sparkles className="w-4 h-4 fill-[#1F2A33]" />
                <span>RARE SPECIALTY SKILL</span>
              </div>

              {/* BOLD WHITE HEADLINE */}
              <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-6 leading-[1.1]">
                Show-Ring Quality, Every Time
              </h2>

              {/* PARAGRAPH */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-medium">
                Most groomers rely on clippers alone. Our angulation hand-scissor grooming is done entirely by hand — no clippers — the same technique used to prepare dogs for the show ring. This style accentuates your dog's natural bone structure and can correct anatomical imperfections. Talk about a show stopper.
              </p>

              {/* FEATURE ROWS */}
              <div className="space-y-4 mb-9 w-full">
                
                {/* ROW 1 */}
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-xs">
                  <CheckCircle2 className="w-5 h-5 text-[#2FC6DE] shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-1">
                    <span className="font-bold text-white text-sm sm:text-base">
                      Angulation Hand-Scissor Full Groom
                    </span>
                    <span className="font-extrabold text-[#2FC6DE] text-sm sm:text-base shrink-0">
                      — $85/hr
                    </span>
                  </div>
                </div>

                {/* ROW 2 */}
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-xs">
                  <CheckCircle2 className="w-5 h-5 text-[#2FC6DE] shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-1">
                    <span className="font-bold text-white text-sm sm:text-base">
                      Hand Stripping
                    </span>
                    <span className="font-extrabold text-[#2FC6DE] text-sm sm:text-base shrink-0">
                      — $75/hr
                    </span>
                  </div>
                </div>

              </div>

              {/* PRIMARY CTA BUTTON */}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2FC6DE] hover:bg-[#25b1c7] text-[#1F2A33] font-bold text-sm sm:text-base uppercase tracking-wider px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Book This Service</span>
                <ExternalLink className="w-4 h-4 text-[#1F2A33]" />
              </a>

            </motion.div>


            {/* RIGHT COLUMN: SCISSOR GROOMING PHOTO & BADGE */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl border-4 sm:border-8 border-slate-700/60 bg-slate-800 group">
                <img 
                  src="https://cdn.imageurlgenerator.com/uploads/4aad0de1-c734-4fb7-901b-0aaf69f1d849.jpg" 
                  alt="Detailed hand-scissor grooming work in progress" 
                  className="w-full h-[360px] sm:h-[440px] md:h-[480px] object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* OVERLAID PILL BADGE BOTTOM-LEFT */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#2FC6DE] text-[#1F2A33] font-black text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 border border-white/20">
                  <Scissors className="w-4 h-4 text-[#1F2A33]" />
                  <span>100% Hand-Scissored</span>
                </div>
              </div>

              {/* BACKDROP DECORATIVE ACCENT RING */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-[28px] border-2 border-dashed border-[#2FC6DE]/30 -z-10 pointer-events-none hidden sm:block" />
            </motion.div>

          </div>
        </div>

      </section>


      {/* ----------------- SPA ADD-ONS TEASER SECTION ----------------- */}
      <section className="relative bg-[#F3FBFD] text-[#1F2A33] py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
        {/* PLAYFUL BACKGROUND ACCENTS */}
        <div className="absolute top-8 left-10 w-28 h-28 rounded-full bg-[#2FC6DE]/15 pointer-events-none blur-xs" />
        <div className="absolute top-1/2 right-6 w-36 h-36 rounded-full bg-[#2FC6DE]/10 pointer-events-none blur-xs" />
        <div className="absolute bottom-10 left-1/3 w-20 h-20 rounded-full bg-[#2FC6DE]/15 pointer-events-none blur-xs" />
        <div className="absolute top-12 right-16 pointer-events-none opacity-20 hidden sm:block">
          <Sparkles className="w-10 h-10 text-[#2FC6DE]" />
        </div>
        <div className="absolute bottom-16 left-12 pointer-events-none opacity-25 hidden sm:block">
          <Bath className="w-8 h-8 text-[#2FC6DE]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* HEADER (CENTERED) */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#2FC6DE]/15 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#2FC6DE]" />
              <span>SPA-DAY EXTRAS</span>
            </div>

            <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] mb-4">
              Add a Little Extra Pampering
            </h2>

            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto font-medium leading-relaxed">
              Small touches that make a big difference — mix and match with any grooming service.
            </p>
          </div>

          {/* GRID OF 8 ADD-ON TILES */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.07
                }
              }
            }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
          >
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Blueberry Facial",
                price: "$5",
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: "5-Min Bath Massage",
                price: "$5",
              },
              {
                icon: <Sun className="w-6 h-6" />,
                title: "Paw & Nose Treatment",
                price: "$5",
              },
              {
                icon: <Droplets className="w-6 h-6" />,
                title: "Deep Conditioning",
                price: "$5",
              },
              {
                icon: <Flame className="w-6 h-6" />,
                title: "Warm Towel",
                price: "$5",
              },
              {
                icon: <Smile className="w-6 h-6" />,
                title: "Teeth Brushing",
                price: "$15",
                note: "Bring your toothbrush back next visit for $10",
              },
              {
                icon: <Palette className="w-6 h-6" />,
                title: "Nail Painting",
                price: "from $15",
              },
              {
                icon: <PlusCircle className="w-6 h-6" />,
                title: "Medicated Bath",
                price: "$10",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, scale: 0.9, y: 20 },
                  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl border border-[#2FC6DE]/30 hover:border-[#2FC6DE] transition-all duration-300 flex flex-col items-center text-center group hover:-translate-y-1.5"
              >
                {/* CIRCULAR CYAN ICON BADGE */}
                <div className="w-12 h-12 rounded-full bg-[#2FC6DE]/15 text-[#2FC6DE] group-hover:bg-[#2FC6DE] group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300 shadow-xs shrink-0">
                  {item.icon}
                </div>

                {/* LABEL */}
                <h3 className="font-bold text-[#1F2A33] text-base sm:text-lg mb-1 leading-snug">
                  {item.title}
                </h3>

                {/* PRICE */}
                <span className="font-extrabold text-[#2FC6DE] text-sm sm:text-base mt-auto">
                  {item.price}
                </span>

                {/* OPTIONAL NOTE */}
                {item.note && (
                  <p className="text-[11px] sm:text-xs text-slate-500 font-normal mt-1.5 leading-tight">
                    {item.note}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* BOTTOM BUTTON */}
          <div className="text-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-[#2FC6DE] text-[#1F2A33] hover:text-white border-2 border-[#2FC6DE] font-bold text-sm sm:text-base uppercase tracking-wider px-8 py-3.5 rounded-full shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>See All Add-Ons</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>


      {/* ----------------- TESTIMONIALS SECTION ----------------- */}
      <section className="relative bg-[#F8FCFD] text-[#1F2A33] py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
        {/* BACKGROUND DECORATIVE ACCENTS */}
        <div className="absolute top-10 right-12 w-32 h-32 rounded-full bg-[#2FC6DE]/10 pointer-events-none blur-xs" />
        <div className="absolute bottom-8 left-10 w-24 h-24 rounded-full bg-[#2FC6DE]/15 pointer-events-none blur-xs" />
        <div className="absolute top-1/3 left-8 pointer-events-none opacity-20 hidden sm:block">
          <Sparkles className="w-8 h-8 text-[#2FC6DE]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* HEADER (CENTERED) */}
          <div className="text-center mb-12 sm:mb-16">
            {/* EYEBROW BADGE */}
            <div className="inline-flex items-center gap-2 bg-[#2FC6DE]/15 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#2FC6DE]" />
              <span>WHAT PET PARENTS SAY</span>
            </div>

            {/* HEADLINE */}
            <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] mb-4">
              Tails Are Wagging
            </h2>

            {/* RATING BADGE */}
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full shadow-xs border border-[#2FC6DE]/20">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#2FC6DE] text-[#2FC6DE]" />
                ))}
              </div>
              <span className="font-bold text-[#1F2A33] text-sm sm:text-base ml-1">
                4.8 Rating from Happy Pet Parents
              </span>
            </div>
          </div>

          {/* TWO-CARD GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            
            {/* CARD 1: MINI POODLE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[24px] p-7 sm:p-9 shadow-lg border border-slate-100 border-t-4 border-t-[#2FC6DE] flex flex-col justify-between relative group hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <Quote className="w-10 h-10 text-[#2FC6DE] rotate-180 mb-4 opacity-80" />
                <p className="text-[#1F2A33] font-medium text-base sm:text-lg leading-relaxed mb-8">
                  "Very responsive to my request for services. Super friendly and did a wonderful job grooming our 1 year old Mini Poodle."
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=200" 
                  alt="Mini Poodle" 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#2FC6DE] shadow-xs"
                />
                <div>
                  <div className="font-bold text-[#1F2A33] text-sm sm:text-base">
                    Mini Poodle Parent
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#2FC6DE]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Review</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CARD 2: RAGDOLL CAT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white rounded-[24px] p-7 sm:p-9 shadow-lg border border-slate-100 border-t-4 border-t-[#2FC6DE] flex flex-col justify-between relative group hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <Quote className="w-10 h-10 text-[#2FC6DE] rotate-180 mb-4 opacity-80" />
                <p className="text-[#1F2A33] font-medium text-base sm:text-lg leading-relaxed mb-8">
                  "Brought my long-haired Ragdoll in for grooming and couldn't be happier — a good bath, gentle handling, and he came home looking (and feeling) so much better."
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200" 
                  alt="Ragdoll Cat" 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#2FC6DE] shadow-xs"
                />
                <div>
                  <div className="font-bold text-[#1F2A33] text-sm sm:text-base">
                    Ragdoll Cat Parent
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#2FC6DE]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Review</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* BOTTOM LINK */}
          <div className="text-center">
            <a
              href="https://www.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#2FC6DE] hover:text-[#219bb0] font-bold text-sm sm:text-base uppercase tracking-wider underline underline-offset-4 decoration-2 transition-colors"
            >
              <span>Read More Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>


      {/* ----------------- LOCATION & BOOKING SECTION ----------------- */}
      <section id="location" className="relative bg-[#F3FBFD] text-[#1F2A33] py-16 sm:py-24 px-4 sm:px-8 overflow-hidden border-t border-[#2FC6DE]/20">
        {/* BACKGROUND DECORATIVE ACCENTS */}
        <div className="absolute top-12 left-8 w-32 h-32 rounded-full bg-[#2FC6DE]/10 pointer-events-none blur-xs" />
        <div className="absolute bottom-10 right-10 w-28 h-28 rounded-full bg-[#2FC6DE]/15 pointer-events-none blur-xs" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: INFO & BOOKING */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              {/* EYEBROW BADGE */}
              <div className="inline-flex items-center gap-2 bg-[#2FC6DE]/15 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 shadow-xs">
                <MapPin className="w-4 h-4 text-[#2FC6DE]" />
                <span>VISIT US</span>
              </div>

              {/* HEADLINE */}
              <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] mb-6">
                Ready for a Spa Day?
              </h2>

              {/* ADDRESS BLOCK */}
              <div className="flex items-start gap-3 text-slate-700 font-medium text-base sm:text-lg mb-6">
                <MapPin className="w-5 h-5 text-[#2FC6DE] shrink-0 mt-1" />
                <span>904 W Kenosha St, Ste A, Broken Arrow, OK 74012</span>
              </div>

              {/* HOURS TABLE */}
              <div className="w-full bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-[#2FC6DE]/20 mb-6">
                <div className="flex items-center gap-2 text-[#2FC6DE] font-bold text-sm uppercase tracking-wider mb-3">
                  <Clock className="w-4 h-4" />
                  <span>Salon Hours</span>
                </div>
                <div className="space-y-2 text-sm sm:text-base text-slate-700 font-medium">
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="font-semibold text-[#1F2A33]">Tuesday – Friday</span>
                    <span className="font-bold text-slate-800">8:00 AM – 4:30 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="font-semibold text-[#1F2A33]">Saturday</span>
                    <span className="font-bold text-slate-800">9:00 AM – 3:30 PM</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span className="font-medium">Sunday & Monday</span>
                    <span className="font-bold text-rose-500">Closed</span>
                  </div>
                </div>
              </div>

              {/* CONTACT LINKS */}
              <div className="space-y-3 mb-6 w-full">
                <div className="flex items-center gap-3 text-slate-700 font-medium text-base">
                  <Phone className="w-5 h-5 text-[#2FC6DE] shrink-0" />
                  <a href={PHONE_TEL} className="hover:text-[#2FC6DE] font-bold transition-colors">
                    {PHONE_NUMBER}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium text-base">
                  <Mail className="w-5 h-5 text-[#2FC6DE] shrink-0" />
                  <a href="mailto:bubblemuttspetgrooming@gmail.com" className="hover:text-[#2FC6DE] font-semibold transition-colors break-all">
                    bubblemuttspetgrooming@gmail.com
                  </a>
                </div>
              </div>

              {/* SMALL NOTE */}
              <p className="text-xs sm:text-sm text-slate-500 italic mb-8">
                Appointment-only — please book ahead. Updated vaccines required.
              </p>

              {/* PRIMARY BUTTON */}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#2FC6DE] hover:bg-[#25b1c7] text-white font-bold text-base sm:text-lg uppercase tracking-wider px-9 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Book Now</span>
                <ExternalLink className="w-5 h-5 text-white" />
              </a>

            </motion.div>


            {/* RIGHT COLUMN: GOOGLE MAPS EMBED */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl border-2 sm:border-4 border-[#2FC6DE]/30 bg-white p-2">
                <iframe
                  title="Bubble Mutts Pet Grooming Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.2252192067425!2d-95.8080133!3d36.0514197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b68da878c4391f%3A0x8e83348ca5df1d41!2s904%20W%20Kenosha%20St%20a%2C%20Broken%20Arrow%2C%20OK%2074012!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="420"
                  style={{ border: 0, borderRadius: '20px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[360px] sm:h-[420px] rounded-[20px]"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ----------------- FAQ SECTION ----------------- */}
      <section id="faq" className="relative bg-white text-[#1F2A33] py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
        {/* BACKGROUND DECORATIVE ACCENTS */}
        <div className="absolute top-10 right-10 w-28 h-28 rounded-full bg-[#2FC6DE]/10 pointer-events-none blur-xs" />
        <div className="absolute bottom-12 left-12 w-32 h-32 rounded-full bg-[#2FC6DE]/10 pointer-events-none blur-xs" />

        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* HEADER */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#2FC6DE]/15 text-[#2FC6DE] font-black text-xs sm:text-sm uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#2FC6DE]" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1F2A33] flex items-center justify-center gap-3">
              <span>Got Questions?</span>
              <Sparkles className="w-7 h-7 text-[#2FC6DE] shrink-0 inline-block" />
            </h2>
          </div>

          {/* ACCORDION LIST */}
          <div className="space-y-4">
            {[
              {
                question: "Do I need an appointment?",
                answer: "Yes — we're an appointment-only shop so every pet gets our full attention. You can book 24/7 online or give us a call."
              },
              {
                question: "What vaccines does my pet need?",
                answer: "We require up-to-date vaccines for the safety and health of all pets in our care. Bring your pet's records to your first appointment, or have your vet fax/email them ahead of time."
              },
              {
                question: "How long does a full groom take?",
                answer: "It depends on your pet's size, coat, and temperament, but most full grooms take between 2-4 hours. We'll always keep you updated on timing."
              },
              {
                question: "Do you groom cats?",
                answer: "Yes! We offer gentle cat bathing, tidy-ups, and lion cuts for cats who need a little extra care."
              }
            ].map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`bg-white rounded-2xl border transition-all duration-300 shadow-xs ${
                    isOpen ? 'border-[#2FC6DE] ring-2 ring-[#2FC6DE]/20 shadow-md' : 'border-slate-200 hover:border-[#2FC6DE]/50'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#1F2A33] focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-[#2FC6DE] text-white rotate-180' : 'bg-[#2FC6DE]/10 text-[#2FC6DE]'
                    }`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>


      {/* ----------------- FOOTER SECTION ----------------- */}
      <footer className="bg-[#1F2A33] text-white pt-16 pb-12 px-4 sm:px-8 border-t border-slate-800 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
            
            {/* BRAND / LOGO COLUMN */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center text-xl shadow-md">
                  🐾
                </div>
                <span className="font-anton text-2xl sm:text-3xl uppercase tracking-wide text-white">
                  Bubble Mutts
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium max-w-sm">
                Low-stress grooming with a gentle touch. Premier pet grooming salon in Broken Arrow, OK.
              </p>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-[#2FC6DE] text-white p-2.5 rounded-full transition-all duration-300"
                aria-label="Facebook Page"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            {/* QUICK LINKS */}
            <div className="lg:col-span-3">
              <h3 className="font-anton text-lg uppercase tracking-wider text-[#2FC6DE] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm font-medium text-slate-300">
                <li>
                  <a href="#" className="hover:text-[#2FC6DE] transition-colors">Home</a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#2FC6DE] transition-colors">Services & Baths</a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#2FC6DE] transition-colors">FAQ</a>
                </li>
                <li>
                  <a 
                    href={BOOKING_URL} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[#2FC6DE] font-bold hover:underline flex items-center gap-1.5"
                  >
                    <span>Book Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="lg:col-span-3">
              <h3 className="font-anton text-lg uppercase tracking-wider text-[#2FC6DE] mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm font-medium text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2FC6DE] shrink-0 mt-1" />
                  <span>904 W Kenosha St, Ste A, Broken Arrow, OK 74012</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#2FC6DE] shrink-0" />
                  <a href={PHONE_TEL} className="hover:text-[#2FC6DE] font-semibold transition-colors">
                    {PHONE_NUMBER}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#2FC6DE] shrink-0" />
                  <a href="mailto:bubblemuttspetgrooming@gmail.com" className="hover:text-[#2FC6DE] transition-colors break-all">
                    bubblemuttspetgrooming@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            {/* HOURS */}
            <div className="lg:col-span-2">
              <h3 className="font-anton text-lg uppercase tracking-wider text-[#2FC6DE] mb-4">
                Hours
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-300 font-medium">
                <div className="flex justify-between">
                  <span>Tue - Fri:</span>
                  <span className="text-white font-semibold">8am - 4:30pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sat:</span>
                  <span className="text-white font-semibold">9am - 3:30pm</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Sun - Mon:</span>
                  <span className="text-rose-400 font-medium">Closed</span>
                </div>
              </div>
            </div>

          </div>

          {/* DIVIDER & COPYRIGHT */}
          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-400 font-medium">
            <p>© 2026 Bubble Mutts Pet Grooming. All rights reserved.</p>
          </div>

        </div>
      </footer>


      {/* ----------------- HAMBURGER OVERLAY MENU ----------------- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2FC6DE]/95 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-12 text-white"
          >
            {/* TOP HEADER IN MENU */}
            <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white text-[#2FC6DE] flex items-center justify-center font-bold">
                  🐾
                </div>
                <span className="font-anton text-2xl uppercase">Bubble Mutts</span>
              </div>

              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-[#2FC6DE] transition-colors focus:outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* MENU LINKS */}
            <div className="max-w-7xl mx-auto w-full my-auto flex flex-col items-center sm:items-start space-y-6 sm:space-y-8">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold">
                Navigation
              </span>
              
              <nav className="flex flex-col items-center sm:items-start gap-4 sm:gap-6 font-anton text-4xl sm:text-6xl uppercase tracking-wide">
                <a 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:translate-x-3 transition-transform duration-300 hover:opacity-80"
                >
                  Home
                </a>
                <a 
                  href="#services" 
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:translate-x-3 transition-transform duration-300 hover:opacity-80 flex items-center gap-3"
                >
                  <span>Services & Baths</span>
                  <Bath className="w-8 h-8 opacity-70" />
                </a>
                <a 
                  href="#about" 
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:translate-x-3 transition-transform duration-300 hover:opacity-80 flex items-center gap-3"
                >
                  <span>Our Pampered Mutts</span>
                  <Heart className="w-8 h-8 opacity-70" />
                </a>
                <a 
                  href={BOOKING_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-yellow-300 hover:translate-x-3 transition-transform duration-300 flex items-center gap-3"
                >
                  <span>Book Appointment</span>
                  <Calendar className="w-8 h-8" />
                </a>
              </nav>

              {/* QUICK INFO IN MENU */}
              <div className="pt-8 border-t border-white/20 w-full max-w-lg flex flex-col gap-3 text-sm sm:text-base font-medium">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-white" />
                  <a href={PHONE_TEL} className="underline hover:text-white/80">
                    {PHONE_NUMBER}
                  </a>
                </div>
                <div className="flex items-center gap-2 opacity-90">
                  <MapPin className="w-4 h-4 text-white" />
                  <span>Pet Grooming Salon — Dog & Cat Specialist</span>
                </div>
                <div className="flex items-center gap-2 opacity-90">
                  <Clock className="w-4 h-4 text-white" />
                  <span>Tue - Sat: 8:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>

            {/* FOOTER IN MENU */}
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-xs text-white/70 border-t border-white/10 pt-4">
              <span>© {new Date().getFullYear()} Bubble Mutts Grooming</span>
              <a 
                href={BOOKING_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="underline font-bold text-white hover:text-white/80"
              >
                Groomore Booking Portal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ----------------- PHOTO DETAIL MODAL ----------------- */}
      <AnimatePresence>
        {activePhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            {photos
              .filter((p) => p.id === activePhoto)
              .map((photo) => (
                <motion.div
                  key={photo.id}
                  initial={{ scale: 0.85, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.85, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white text-[#2FC6DE] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
                >
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#2FC6DE] text-white flex items-center justify-center font-bold hover:bg-[#25b1c7] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden mb-6 shadow-inner">
                    <img 
                      src={photo.url} 
                      alt={photo.alt} 
                      className="w-full h-full object-cover" 
                    />
                  </div>

                  <span className="inline-block bg-[#2FC6DE]/10 text-[#2FC6DE] text-xs font-black uppercase px-3 py-1 rounded-full mb-2">
                    {photo.tag}
                  </span>

                  <h3 className="font-anton text-2xl sm:text-3xl uppercase tracking-wide mb-1 text-slate-900">
                    {photo.title}
                  </h3>

                  <p className="text-slate-600 text-sm mb-6 font-medium">
                    {photo.subtitle}
                  </p>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#2FC6DE] text-white font-bold uppercase tracking-wider py-3.5 rounded-full hover:bg-[#25b1c7] transition-all shadow-md text-sm"
                  >
                    <span>Book This Service Now</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
