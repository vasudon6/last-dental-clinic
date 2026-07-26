import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Microscope, Activity, Shield, Sparkles, Clock, HeartHandshake, X } from 'lucide-react';

const USPS = [
  { icon: Activity, title: "Painless Procedures", desc: "Advanced local anesthesia protocols ensuring a completely comfortable experience.", fullDesc: "Our advanced local anesthesia protocols ensure a completely comfortable experience. We utilize specially formulated anesthetic mixtures and techniques to minimize discomfort during the initial numbing phase. Throughout the entire procedure, patients report feeling relaxed and pain-free, often watching movies or listening to music while we work." },
  { icon: Microscope, title: "Latest Technology", desc: "Utilizing state-of-the-art dental equipment and high-mag loupes for precise treatments.", fullDesc: "Utilizing state-of-the-art dental equipment and high-magnification loupes for pristine, precise treatments. We use the latest technology in digital dentistry, including 3D oral scanners and digital X-rays, which lead to faster healing and better outcomes. Our high-magnification tools ensure every procedure is performed with the utmost care to maximize longevity." },
  { icon: Sparkles, title: "100% Natural Smile", desc: "Artistic smile design matched precisely to your facial proportions.", fullDesc: "Artistic smile design matched precisely to your facial proportions. We do not use a 'one-size-fits-all' approach. Your dentist will meticulously design a smile that complements your bone structure, lip line, and facial aesthetics, using premium ceramic and zirconia crowns for an undetectable, natural transition." },
  { icon: Shield, title: "Guaranteed Results", desc: "Quality assurance on all our implants and restorative procedures with long-term support.", fullDesc: "Quality assurance on all our implants and restorative procedures with long-term support. We stand behind our work. Our meticulous techniques ensure exceptional durability for fillings, root canals, and implants. Should the results fall short of our rigorous standards due to clinical factors, we provide corrective procedures. You also receive ongoing support to help maintain your oral health." },
  { icon: HeartHandshake, title: "Dedicated Care", desc: "One-on-one attention from our expert dentists from consultation to recovery.", fullDesc: "One-on-one attention from our expert dentists from consultation to recovery. Unlike clinics that rely heavily on junior staff, our chief dentist is intimately involved in every critical step of your procedure, from the initial smile design to the final implant placement, ensuring the highest medical standards." },
  { icon: Clock, title: "Fast Recovery", desc: "Minimally invasive techniques allowing you to return to normal activities quickly.", fullDesc: "Minimally invasive techniques allowing you to return to normal activities quickly. Our advanced dental technology and minimally invasive methods cause minimal trauma to the gums and jaw. This translates to significantly reduced swelling and discomfort, allowing most of our patients to resume their normal daily activities and work within just a few days." },
];

export default function WhyChooseUs() {
  const [selectedUsp, setSelectedUsp] = useState<typeof USPS[0] | null>(null);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (selectedUsp) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedUsp]);

  return (
    <section className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Why Choose Us</h3>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">Excellence in Dental Restoration</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">We set the benchmark for clinical excellence and patient satisfaction.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {USPS.map((usp, idx) => (
            <motion.div
              key={idx}
              initial="rest"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              variants={{
                rest: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { delay: idx * 0.1 } },
                hover: { y: -5, boxShadow: "0 10px 30px -10px rgba(20, 184, 166, 0.2)" }
              }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all duration-300 group/usp flex flex-col relative overflow-hidden cursor-pointer"
              
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-sky-50/50 opacity-0 group-hover/usp:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover/usp:scale-110 transition-transform duration-300 shadow-sm group-hover/usp:bg-blue-500 group-hover/usp:border-blue-500 group-hover/usp:shadow-blue-200/50">
                  <motion.div
                    variants={{
                      rest: { y: 0 },
                      visible: { y: 0 },
                      hover: { y: [0, -4, 0], transition: { repeat: Infinity, duration: 2, ease: "easeInOut" } }
                    }}
                  >
                    <usp.icon size={24} className="text-slate-400 group-hover/usp:text-white transition-colors" />
                  </motion.div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover/usp:text-blue-800 transition-colors">{usp.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{usp.fullDesc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedUsp && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 z-[200] flex items-end sm:items-center justify-center p-3 pb-[100px] sm:p-4"
            onClick={() => setSelectedUsp(null)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full sm:w-[500px] max-h-[calc(100vh-120px)] sm:max-h-[85vh] rounded-2xl shadow-xl overflow-hidden flex flex-col relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm rounded-full p-1 shadow-sm border border-slate-200">
                <button 
                  onClick={() => setSelectedUsp(null)}
                  className="p-1 rounded-full text-slate-500 hover:bg-slate-100 transition-colors bg-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="overflow-y-auto flex-1 min-h-0 p-6 sm:p-8 pt-12">
                <div className="w-16 h-16 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6">
                  <selectedUsp.icon size={32} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4">{selectedUsp.title}</h2>
                <div className="prose prose-slate prose-sm sm:prose-base">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {selectedUsp.fullDesc}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
