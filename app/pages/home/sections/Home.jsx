"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Phone, Search, Star, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const courseCards = [
  {
    title: "React",
    image: "/placeholder.svg?height=300&width=400",
    lessons: 12,
    students: 50,
    price: 70,
    originalPrice: 120,
    description: "It is long established fact that a reader will be distracted."
  },
  {
    title: "Vue.js",
    image: "/placeholder.svg?height=300&width=400",
    lessons: 15,
    students: 45,
    price: 65,
    originalPrice: 110,
    description: "Master modern web development with Vue.js framework."
  },
  {
    title: "Angular",
    image: "/placeholder.svg?height=300&width=400",
    lessons: 18,
    students: 40,
    price: 75,
    originalPrice: 130,
    description: "Build enterprise-grade applications with Angular."
  }
];

const professions = ["Lawyer", "Designer", "Developer"];

const LandingPage = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [profession, setProfession] = useState("");
  const [professionIndex, setProfessionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    let timeout;
    const currentProfession = professions[professionIndex];
    
    if (isTyping) {
      if (profession.length < currentProfession.length) {
        timeout = setTimeout(() => {
          setProfession(currentProfession.slice(0, profession.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000);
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
    <div className="min-h-screen bg-[#EEF3FF]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg" />
            <div className="flex flex-col">
              <span className="text-xl font-bold">AcoCV</span>
              <span className="text-xs text-gray-500 -mt-1">by simplified</span>
            </div>
          </div>
        </div>
      
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
          <Link href="/pages/about" className="text-gray-700 hover:text-gray-900">About Us</Link>
          <Link href="/pages/resume" className="text-gray-700 hover:text-gray-900">Resume</Link>
          <Link href="/pages/event" className="text-gray-700 hover:text-gray-900">Events</Link>
          <Link href="/pages/pricing" className="text-gray-700 hover:text-gray-900">Pricing</Link>
          {/* <Link href="/pages/skillbank" className="text-gray-700 hover:text-gray-900">SkillBank</Link> */}
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="p-2 hover:bg-gray-100 rounded-full">
            <Search className="w-5 h-5" />
          </button> */}
          <button onClick={() => window.location.href = '/pages/contact'} className="p-2 hover:bg-gray-100 rounded-full">
            <Phone className="w-5 h-5" />
          </button>
          <button onClick={() => window.location.href = '/pages/contact'} className="px-6 py-2 bg-gradient-to-r from-blue-500 to-pink-500 text-white rounded-full hover:opacity-90 transition-opacity">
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
      <main className="px-6 py-12 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl font-bold leading-tight">
            You Deserve a Stunning Website{" "}
            <motion.span
              key={profession}
              className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 text-transparent bg-clip-text"
            >
              {profession}
            </motion.span>{" "}
            |
          </h1>

          <div className="flex items-center gap-2">
            <div className="flex -space-x-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-white overflow-hidden"
                >
                  <Image
                    src={`/placeholder.svg?height=48&width=48`}
                    alt={`User ${i}`}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-gray-600">Joined 10K+ people already</p>
          </div>

          <button 
            onClick={() => window.location.href = '/pages/resume'}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-pink-500 text-white rounded-full hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            Explore Now
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
          </button>
        </div>

        <div className="relative w-full max-w-md mx-auto">
          <div className="relative h-[600px]">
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
                    // Adjusting the top position to show 10% of the next two cards
                    top: offset === 1 ? -60 : offset === 2 ? -120 : 0,
                    // Adjusting the right position to show the back cards
                    right: offset > 0 ? -30 * offset : 0,
                  }}
                  animate={{
                    scale: 1 - (offset * 0.05),
                    opacity: 1 - (offset * 0.2),
                    rotateX: offset * 10,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut"
                  }}
                >
                  <div className="bg-white rounded-3xl shadow-lg p-4">
                    <div className="relative rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-purple-500 to-purple-700">
                      <Image
                        src={card.image}
                        alt="Course thumbnail"
                        width={400}
                        height={300}
                        className="object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                        -40% Off
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border rounded" />
                          {card.lessons} Lessons
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border rounded" />
                          {card.students} students
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold">{card.title}</h2>
                      <p className="text-gray-600">{card.description}</p>

                      <div className="flex items-center gap-2">
                        {Array(5).fill(null).map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="text-gray-600">(Reviews)</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold">${card.price}</span>
                          <span className="text-gray-400 line-through">${card.originalPrice}</span>
                        </div>
                        <Link
                          href="#"
                          className="text-gray-500 hover:text-gray-700 flex items-center gap-2"
                        >
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="absolute bottom-[-80px] left-1/2 transform -translate-x-1/2 flex gap-4">
            <button 
              onClick={prevCard}
              className="p-4 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextCard}
              className="p-4 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>

      {/* Decorative Star - Now fixed position */}
      <div className="fixed bottom-8 left-8 z-50">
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
      </div>
    </div>
  );
};

export default LandingPage;