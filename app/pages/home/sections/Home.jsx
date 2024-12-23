"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Phone, Search, Star, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const courseCards = [
  {
    title: "Computer Science",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnFsXLASD2yggmd2hXJi3MgN5M2azY_aD93w&s",
    lessons: 12,
    students: 50,
    price: 70,
    originalPrice: 120,
    description: "More than 4000 resumes developed for Computer science freshers"
  },
  {
    title: "MBA in Finance",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM9H6cpFJcTzNg-Xx7thKD5wrBoNrhLfCTrw&s",
    lessons: 15,
    students: 45,
    price: 65,
    originalPrice: 110,
    description: "94 out of 100 Finance post graduates placed until now"
  },
  {
    title: "UI/UX Designer",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtqKiH_NywDsR5f2-D6KWsznso4ChVUOq7sg&s",
    lessons: 18,
    students: 40,
    price: 75,
    originalPrice: 130,
    description: "A resume that is better than any graphic you've ever designed"
  }
];

const professions = ["AI Powered", "HR reviewed", "ATS friendly"];

const LandingPage = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [profession, setProfession] = useState("");
  const [professionIndex, setProfessionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auto change cards every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % courseCards.length);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout;
    const currentProfession = professions[professionIndex];
    
    if (isTyping) {
      if (profession.length < currentProfession.length) {
        timeout = setTimeout(() => {
          setProfession(currentProfession.slice(0, profession.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 5000);
      }
    } else {
      if (profession.length > 0) {
        timeout = setTimeout(() => {
          setProfession(profession.slice(0, profession.length - 1));
        }, 50);
      } else {
        setProfessionIndex((professionIndex + 1) % professions.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [profession, professionIndex, isTyping]);

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % courseCards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + courseCards.length) % courseCards.length);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EEF3FF] to-[#D7E3FF] overflow-x-hidden max-w-full">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-4 w-full max-w-full mx-auto bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg" />
          <div className="flex flex-col">
            <span className="text-xl font-bold">AcoCV</span>
            <span className="text-xs text-gray-500 -mt-1">by simplified</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
          <Link href="/pages/about" className="text-gray-700 hover:text-gray-900">About Us</Link>
          <Link href="/pages/resume" className="text-gray-700 hover:text-gray-900">Resume</Link>
          <Link href="/pages/event" className="text-gray-700 hover:text-gray-900">Events</Link>
          <Link href="/pages/pricing" className="text-gray-700 hover:text-gray-900">Pricing</Link>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => window.location.href = '/pages/contact'} className="p-2 hover:bg-gray-100 rounded-full">
            <Phone className="w-5 h-5" />
          </button>
          <button onClick={() => window.location.href = '/pages/contact'} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-pink-500 text-white rounded-full hover:opacity-90 transition-opacity text-sm md:text-base md:px-6">
            Contact
          </button>
          <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-gray-100 rounded-full">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50"
          >
            <div className="p-4">
              <button onClick={toggleSidebar} className="mb-4">
                <X className="w-6 h-6" />
              </button>
              <div className="flex flex-col gap-4">
                <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
                <Link href="/pages/about" className="text-gray-700 hover:text-gray-900">About Us</Link>
                <Link href="/pages/resume" className="text-gray-700 hover:text-gray-900">Resume</Link>
                <Link href="/pages/event" className="text-gray-700 hover:text-gray-900">Events</Link>
                <Link href="/pages/pricing" className="text-gray-700 hover:text-gray-900">Pricing</Link>
                <Link href="/pages/skillbank" className="text-gray-700 hover:text-gray-900">SkillBank</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <main className="px-4 sm:px-6 py-12 w-full max-w-full mx-auto md:grid md:grid-cols-2 gap-8 md:gap-12 items-center text-center">
        <div className="space-y-8 mb-12 md:mb-0">
          <h1 className="ml-8 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-center">
            You Deserve a{" "}
            <span className="text-black">
              Stunning
            </span>{" "}
            Resume 
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            <motion.span
              key={profession}
              className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
            >
              {profession}
            </motion.span>{" "}
            |
          </h2>

          <div className="flex items-center justify-center gap-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpahVq7HJTNAk5Vqaz225gFyro8fMEMEqjBA&s"
                  alt="User 1"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_yYmqglwWA3MVulz1SfE-ONlEM8LMeaLsrw&s"
                  alt="User 2" 
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPzjgevEc0MAVfM4hSdQkUU9HRKMdBh8ItHA&s"
                  alt="User 3"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <p className="text-gray-600 font-medium">Joined 10K+ candidates already</p>
          </div>

          <button 
            onClick={() => window.location.href = '/pages/resume'}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-pink-500 text-white rounded-full hover:opacity-90 transition-opacity inline-flex items-center gap-4 text-lg font-semibold shadow-lg" // Increased gap from 2 to 4
          >
            Explore Now
            <div className="w-2 h-2 bg-white rounded-full animate-ping" style={{ marginLeft: '8px' }} /> 
          </button>
        </div>

        <div className="relative w-full max-w-md mx-auto">
          <div className="relative h-[500px] sm:h-[600px]">
            {courseCards.map((card, index) => {
              const isCurrentCard = index === currentCard;
              const offset = ((index - currentCard + courseCards.length) % courseCards.length);
              
              return (
                <motion.div
                  key={index}
                  className="absolute w-full"
                  style={{ 
                    zIndex: 3 - offset,
                    transformOrigin: 'center bottom',
                    top: offset === 1 ? -20 : offset === 2 ? -40 : 0,
                    right: offset > 0 ? -20 * offset : 0,
                  }}
                  animate={{
                    scale: 1 - (offset * 0.05),
                    opacity: 1 - (offset * 0.2),
                    rotateX: offset * 5,
                  }}
                  transition={{
                    duration: 2,
                    ease: "backOut"
                  }}
                >
                  <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 p-4 sm:p-6 backdrop-blur-sm bg-white/90">
                    <div className="relative rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                      <Image
                        src={card.image}
                        alt="Course thumbnail"
                        width={400}
                        height={300}
                        className="object-cover transform hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                        -40% Off
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                          <div className="w-4 h-4 bg-indigo-500 rounded-full animate-pulse" />
                          {card.lessons} Lessons
                        </div>
                        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                          <div className="w-4 h-4 bg-pink-500 rounded-full animate-pulse" />
                          {card.students} students
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{card.title}</h2>
                      <p className="text-gray-600 leading-relaxed">{card.description}</p>

                      <div className="flex items-center gap-2">
                        {Array(5).fill(null).map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-bounce" style={{animationDelay: `${i * 0.1}s`}} />
                        ))}
                        <span className="text-gray-600 font-medium">(5.0)</span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">${card.price}</span>
                          <span className="text-gray-400 line-through text-lg">${card.originalPrice}</span>
                        </div>
                        <Link
                          href="#"
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
                        >
                          Learn More
                          <ArrowRight className="w-4 h-4 animate-pulse" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex justify-center gap-4 mt-12 md:mt-0"> {/* Increased mobile margin from mt-8 to mt-12 */}
            <button 
              onClick={prevCard}
              className="p-4 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors flex items-center justify-center"
              aria-label="Previous Card"
            >
              <ArrowLeft className="w-6 h-6 text-blue-600" />
            </button>
            <button 
              onClick={nextCard}
              className="p-4 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors flex items-center justify-center"
              aria-label="Next Card"
            >
              <ArrowRight className="w-6 h-6 text-blue-600" />
            </button>
          </div>
        </div>
      </main>

      {/* Decorative Star */}
      {/* <div className="fixed bottom-8 left-8 z-40">
        <motion.div 
          animate={{ 
            rotate: 360,
          }}
          transition={{ 
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" className="text-purple-500">
            <path
              d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
      </div> */}
    </div>
  );
};

export default LandingPage;
