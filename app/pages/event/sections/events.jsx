'use client'
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';
const events = [
  {
    id: 1,
    title: 'International Education Fair 2024',
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 2,
    title: 'Painting Art Contest 2020',
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 3,
    title: 'Histudy education Fair 2024',
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 4,
    title: 'Elegant Light Box Paper Cut Dioramas',
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 5,
    title: "Most Effective Ways Education's Problems.",
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 6,
    title: 'Top 7 Common About Education.',
    image: '/placeholder.svg?height=200&width=300',
    location: 'IAC Building',
    time: '8:00 am - 5:00 pm',
  },
  {
    id: 7,
    title: 'Future of Online Learning',
    image: '/placeholder.svg?height=200&width=300',
    location: 'Virtual',
    time: '10:00 am - 2:00 pm',
  },
  {
    id: 8,
    title: 'AI in Education Symposium',
    image: '/placeholder.svg?height=200&width=300',
    location: 'Tech Center',
    time: '9:00 am - 4:00 pm',
  },
  {
    id: 9,
    title: 'Global Education Summit 2024',
    image: '/placeholder.svg?height=200&width=300',
    location: 'Convention Center',
    time: '8:00 am - 6:00 pm',
  },
  // Add more events as needed
];

const EventCard = ({ event, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative group"
  >
    <div className="relative">
      <Image
        src={event.image}
        alt={event.title}
        width={300}
        height={200}
        className="w-full h-48 object-cover"
      />
      <div className="absolute top-4 right-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-3 h-3 bg-blue-400 rounded-full"
        />
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{event.time}</span>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-4 line-clamp-2">
        {event.title}
      </h3>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-2 bg-gray-100 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
      >
        View →
      </motion.button>
    </div>
  </motion.div>
);

const EventsGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 6;
  const totalPages = Math.ceil(events.length / eventsPerPage);

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 font-['Poppins']">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold mb-4">All Event</h1>
        <p className="text-gray-600">
          Event that help beginner designers become true unicorns.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </AnimatePresence>

      <div className="flex justify-center items-center gap-2 mt-12">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-50"
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
        {[...Array(totalPages)].map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-10 h-10 flex items-center justify-center rounded-full ${
              currentPage === index + 1
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </motion.button>
        ))}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-50"
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default EventsGrid;