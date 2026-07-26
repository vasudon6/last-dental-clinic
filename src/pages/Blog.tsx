import React, { useEffect, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileNav from '../components/MobileNav';

const AIChatbot = React.lazy(() => import('../components/AIChatbot'));

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden flex flex-col pb-24 sm:pb-0">
      <Navbar />
      
      <main className="flex-grow px-4 py-12 md:py-20 max-w-4xl mx-auto w-full">
        <article className="prose prose-lg prose-slate prose-blue max-w-none bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
            Welcome to Vasu Dental Clinic: Central India's Premier Dental Care
          </h1>
          
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-12 font-medium">
            <span>Published: Clinic Updates</span>
            <span>•</span>
            <span>5 min read</span>
          </div>

          <p className="text-xl leading-relaxed text-slate-700 mb-8 font-medium">
            Welcome to <strong>Vasu Dental Clinic</strong>, where your smile is our top priority. Located in the heart of Raipur, we understand that a healthy, beautiful smile is essential for your confidence and overall well-being. Led by Chief Surgeon <strong>Dr. Vasu Koshle</strong>, our clinic is dedicated to providing world-class dental treatments with a gentle, patient-centric approach.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Comprehensive Dental Services</h2>
          <p>
            We offer a wide range of advanced dental treatments under one roof, utilizing state-of-the-art technology to ensure the best possible outcomes for our patients.
          </p>
          
          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">1. Painless Root Canal Treatment</h3>
          <p>
            Say goodbye to tooth pain. We utilize advanced microscopic endodontics and a specialized Painless Anesthesia Protocol to ensure your root canal procedure is completely comfortable and highly effective.
          </p>
          
          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">2. Advanced Dental Implants</h3>
          <p>
            A permanent, natural-looking solution for missing teeth. Our dental implants look, feel, and function exactly like your natural teeth, restoring both your smile and your ability to chew perfectly.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">3. Smile Designing & Cosmetic Dentistry</h3>
          <p>
            From professional teeth whitening to custom veneers, we craft flawless smiles that perfectly complement your facial symmetry. Your dream smile is just a consultation away.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">4. Orthodontics (Braces & Clear Aligners)</h3>
          <p>
            Achieve perfectly aligned teeth with our range of orthodontic solutions. We offer traditional braces as well as modern, nearly invisible clear aligners for teens and adults alike.
          </p>

          <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">5. Pediatric Dentistry</h3>
          <p>
            We offer a welcoming, fun, and comfortable environment for our youngest patients, ensuring their dental journey starts with a positive experience and builds a foundation for lifelong oral health.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Why Choose Vasu Dental Clinic?</h2>
          <ul>
            <li><strong>Expert Care:</strong> Over a decade of clinical experience and 5,000+ happy, smiling patients across Central India.</li>
            <li><strong>Advanced Technology:</strong> We use the latest medical equipment, 3D imaging, and international sterilization protocols for 100% safety.</li>
            <li><strong>Painless Procedures:</strong> Our signature Painless Anesthesia Protocol ensures maximum comfort during all surgical and non-surgical treatments.</li>
            <li><strong>Transparent Pricing:</strong> No hidden costs or surprises, just honest, customized treatment plans tailored to your needs.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Begin Your Smile Journey Today</h2>
          <p>
            Don't let dental issues hold you back from living your best life. Whether you need a routine checkup or a full mouth restoration, our expert team is here to help. Book a consultation today and experience the difference at Vasu Dental Clinic.
          </p>
        </article>
      </main>
      
      <Footer />
      <MobileNav />
      <Suspense fallback={null}>
        <AIChatbot />
      </Suspense>
    </div>
  );
}
