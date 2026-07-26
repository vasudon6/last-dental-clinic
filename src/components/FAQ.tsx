import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: "What dental services do you offer?",
    answer: "At Vasu Dental Clinic, we offer a comprehensive range of services including Painless Root Canal Treatments, Dental Implants, Teeth Whitening, Orthodontics (Clear Aligners & Braces), Smile Designing, and Pediatric Dentistry."
  },
  {
    question: "Is the root canal treatment really painless?",
    answer: "Yes! We use advanced microscopic endodontics and a specialized Painless Anesthesia Protocol. This ensures you remain completely comfortable and relaxed throughout the entire procedure."
  },
  {
    question: "How much do dental implants cost?",
    answer: "The cost of dental implants varies depending on your specific needs, the number of implants required, and any prerequisite procedures like bone grafting. We offer a detailed consultation where Dr. Vasu Koshle will provide a transparent and custom treatment plan."
  },
  {
    question: "Do you provide treatments for children?",
    answer: "Absolutely. We have specialized pediatric dentistry services focusing on preventive care and child dental health in a friendly, comfortable environment."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an in-clinic or video consultation easily through our website using the 'Book Consultation' button, or you can call our clinic directly. We offer flexible scheduling to accommodate your needs."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>
        <p className="text-slate-600 text-lg">Everything you need to know about your restoration journey.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-2xl transition-colors duration-300 ${
              openIndex === index ? 'bg-white border-blue-200 shadow-sm' : 'bg-white/50 border-slate-200 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
              <span className={`text-lg font-bold pr-8 transition-colors ${openIndex === index ? 'text-blue-900' : 'text-slate-800'}`}>
                {faq.question}
              </span>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
