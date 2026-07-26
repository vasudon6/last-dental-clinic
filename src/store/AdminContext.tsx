import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { collection, doc, onSnapshot, setDoc, addDoc, deleteDoc, updateDoc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";


export type Booking = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  type: string;
  date: string;
  time: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
};

export type Transformation = {
  id: string;
  image: string;
};

export type Review = {
  id: string;
  name: string;
  outcome: string;
  image: string;
  videoUrl?: string;
};

export type GeneralImage = {
  id: string;
  key: string;
  url: string;
};

export type DoctorBullet = {
  icon: 'Award' | 'ShieldCheck' | 'Star';
  text: string;
};

export type Doctor = {
  id: string;
  name: string;
  title: string;
  qualification: string;
  experience: string;
  image: string; // Used direct URL instead of imageId mapping for simplicity since they can add dynamically
  description: string;
  bullets: DoctorBullet[];
};

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type AppData = {
  transformations: Transformation[];
  reviews: Review[];
  generalImages: GeneralImage[];
  doctors: Doctor[];
  services: Service[];
  aiApiKey?: string;
  clinicContext?: string;
};

export type Query = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

interface AdminContextType {
  bookings: Booking[];
  queries: Query[];
  addBooking: (b: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  deleteBooking: (id: string) => void;
  addQuery: (q: Omit<Query, 'id' | 'createdAt'>) => void;
  deleteQuery: (id: string) => void;

  publicData: AppData;
  draftData: AppData;
  setDraftData: React.Dispatch<React.SetStateAction<AppData>>;
  publishChanges: () => void;
  discardChanges: () => void;
}

const DEFAULT_TRANSFORMATIONS = [
  { id: '1', image: "https://storage.googleapis.com/aistudio-user-uploads-us-central1/7a44fbf8-500e-4369-ba13-1d0fc8789d9e/image_2025_02_20_08_34_22_386_AM.png" },
];

const DEFAULT_REVIEWS = [
  { id: '1', name: "Rahul S.", outcome: "Root Canal Treatment", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/Ry21kp2nncg?si=rf7-bKdJdDJX8cSF" },
  { id: '2', name: "Amit P.", outcome: "Dental Implants", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/P6jFfHv5dIE?si=HKxvuiqN0glsBYG2" },
  { id: '3', name: "Vikram K.", outcome: "Teeth Whitening", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/kxlflcDl7as?si=C6zjQr0fuUgRl4T9" },
  { id: '4', name: "Suresh M.", outcome: "Orthodontics", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/TTsgSNXNFRY?si=QXe1yZZlJzNn83Z_" },
  { id: '5', name: "Rajat D.", outcome: "Smile Designing", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/v9tFL2cpLxw?si=hyy1hdd7_iv7NWEL" },
  { id: '6', name: "Nitin Y.", outcome: "Dental Implants", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600", videoUrl: "https://youtube.com/shorts/EqeKzTOUtVE?si=362UWNj_MJm7zkiA" },
];

const DEFAULT_GENERAL_IMAGES = [
  { id: 'hero-bg', key: 'Hero Background', url: 'https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_1600/v1784274462/Gemini_Generated_Image_bokkn8bokkn8bokk_bqdmq8.png' },
  { id: 'hero-bg-mobile', key: 'For Mobile Hero Background', url: 'https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_1600/v1784274462/Gemini_Generated_Image_bokkn8bokkn8bokk_bqdmq8.png' },
  { id: 'clinic-1', key: 'Clinic Interior 1', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=60&w=600' },
  { id: 'clinic-2', key: 'Clinic OT Room', url: 'https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_800/v1784215462/clinic-2_jq1ta5.jpg' },
  { id: 'clinic-3', key: 'Clinic Consultation', url: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=60&w=600' },
  { id: 'clinic-4', key: 'Clinic Lounge', url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=60&w=600' },
];

const DEFAULT_DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Vasu Koshle",
    title: "Chief Dental Surgeon",
    qualification: "B.D.S, M.D.S",
    experience: "15+",
    image: "https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_800/v1784211663/istockphoto-177373093-612x612_ayuplq.jpg",
    description: "Renowned as Central India's leading dental surgeon, Dr. Koshle combines medical precision with an artistic approach to smile designing. With over 10,000 successful procedures, he ensures maximum patient comfort and natural-looking results.",
    bullets: [
      { icon: "Award", text: "Diplomate, Indian Board of Orthodontics" },
      { icon: "ShieldCheck", text: "Specialist in Painless Root Canals & Implants" },
      { icon: "Star", text: "Pioneer of Painless Dental Anesthesia Protocol" }
    ]
  },
  {
    id: "2",
    name: "Dr. Anjali Desai",
    title: "Senior Consultant",
    qualification: "B.D.S, M.D.S (Prosthodontics)",
    experience: "12+",
    image: "https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_800/v1784211725/indian-female-doctor-22957497_mtfk5q.webp",
    description: "Specializing in advanced dental implants and smile restoration, Dr. Desai brings a meticulous eye for detail. Her gentle approach and exceptional restorative designs have earned her widespread acclaim.",
    bullets: [
      { icon: "Award", text: "Gold Medalist in Prosthodontics" },
      { icon: "ShieldCheck", text: "Expert in Full Mouth Rehabilitation" },
      { icon: "Star", text: "Advanced Smile Designing Specialist" }
    ]
  },
  {
    id: "3",
    name: "Dr. Rajesh Kumar",
    title: "Orthodontist",
    qualification: "B.D.S, M.D.S (Orthodontics)",
    experience: "10+",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=60&w=800",
    description: "Dr. Kumar is an expert in clear aligners and traditional braces. His precise alignment techniques ensure minimal discomfort and faster results for patients.",
    bullets: [
      { icon: "Award", text: "Member, Indian Orthodontic Society" },
      { icon: "ShieldCheck", text: "Clear Aligners Expert" },
      { icon: "Star", text: "Smile Correction Specialist" }
    ]
  },
  {
    id: "4",
    name: "Dr. Priya Singh",
    title: "Pediatric Dentist",
    qualification: "B.D.S, M.D.S (Pedodontics)",
    experience: "8+",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=60&w=800",
    description: "Focusing on preventive care and child dental health, Dr. Singh oversees our pediatric dentistry protocols to ensure a cavity-free future for our young patients.",
    bullets: [
      { icon: "Award", text: "Certified Pediatric Dentist" },
      { icon: "ShieldCheck", text: "Advanced Preventive Care Protocol" },
      { icon: "Star", text: "Child-Friendly Treatment Specialist" }
    ]
  },
  {
    id: "5",
    name: "Dr. Vikram Aditya",
    title: "Endodontist",
    qualification: "B.D.S, M.D.S (Endodontics)",
    experience: "14+",
    image: "https://res.cloudinary.com/yfn8ptmo/image/upload/f_auto,q_auto,w_800/v1784211771/mature-indian-doctor-smiling-portrait-male-medical-uniform-standing-plain-background-shadow-61211828_wu16i6.webp",
    description: "A pioneer in microscopic root canal treatments, Dr. Aditya uses ultra-refined techniques for pain-free endodontics, delivering flawless results.",
    bullets: [
      { icon: "Award", text: "Micro-Endodontics Pioneer" },
      { icon: "ShieldCheck", text: "Single-Visit Root Canal Expert" },
      { icon: "Star", text: "International Guest Lecturer" }
    ]
  }
];

const DEFAULT_SERVICES: Service[] = [
  { id: '1', title: "Root Canal Treatment", description: "Advanced painless root canal treatment using microscopic techniques. Our state-of-the-art procedure ensures that you experience absolutely no discomfort. We utilize the latest rotary endodontics and 3D imaging to precisely locate and clean the infected pulp. This minimally invasive approach preserves more of your natural tooth structure and significantly reduces recovery time. The entire procedure is often completed in a single visit, allowing you to return to your normal routine immediately with a restored, pain-free smile.", image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600" },
  { id: '2', title: "Dental Implants", description: "Permanent, natural-looking tooth replacements to restore your perfect smile. We offer premium titanium and zirconia implants that fuse seamlessly with your jawbone, providing unparalleled stability and bone preservation. From single tooth replacement to full-mouth rehabilitation using the All-on-4 technique, our chief implantologist meticulously plans each case using 3D CBCT scans. The result is a fully functional, aesthetically flawless set of teeth that feel and function exactly like your natural ones, lasting a lifetime with proper care.", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600" },
  { id: '3', title: "Teeth Whitening", description: "Professional teeth whitening for a brighter, more confident smile. Say goodbye to stubborn coffee, tea, and tobacco stains. Our clinical-grade laser whitening system penetrates deep into the enamel to lift years of discoloration in just one 45-minute session. Unlike over-the-counter kits, our customized treatment includes a protective barrier for your gums to prevent sensitivity. Walk out with a dazzling smile that is up to 8 shades lighter, guaranteed to leave a lasting impression wherever you go.", image: "https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&w=600" },
  { id: '4', title: "Orthodontics", description: "Clear aligners and braces for perfectly aligned teeth. Whether you are dealing with overcrowding, gaps, or bite issues, our orthodontic solutions are tailored for children, teens, and adults. We specialize in invisible aligner technology, offering a discreet, comfortable, and removable alternative to traditional metal braces. For complex cases, we provide aesthetic ceramic braces. Our comprehensive digital treatment planning lets you visualize your final smile before we even begin, ensuring precise, predictable, and stunning results.", image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600" },
  { id: '5', title: "Smile Designing", description: "Comprehensive cosmetic treatments to enhance your smile aesthetics. We believe every smile is a unique work of art. Our Digital Smile Design (DSD) protocol analyzes your facial proportions, lip dynamics, and tooth harmony to create a custom blueprint for your ideal smile. Using ultra-thin porcelain veneers, gum contouring, and precise composite bonding, we can correct chips, cracks, discoloration, and minor misalignments. The transformation is profound, designed to complement your natural beauty and boost your self-esteem.", image: "https://images.unsplash.com/photo-1537368910025-7028dd906d3f?auto=format&fit=crop&w=600" },
  { id: '6', title: "Pediatric Dentistry", description: "Gentle and specialized dental care for children of all ages. We create a fun, fear-free environment to ensure your child's first dental visits are positive and engaging. Our pediatric specialists focus on preventive care, including fluoride treatments, dental sealants, and proper brushing techniques. We handle early childhood caries with minimally invasive methods and monitor jaw development to intercept potential orthodontic issues early. We are dedicated to building a foundation of excellent oral health that will last a lifetime.", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600" },
  { id: '7', title: "Tooth Extraction", description: "Painless and safe removal of damaged or wisdom teeth. When a tooth cannot be saved due to severe decay, trauma, or impaction, our surgical team ensures a smooth, atraumatic extraction. We specialize in complex wisdom tooth surgeries, utilizing advanced local anesthesia and conscious sedation options to eliminate pain and anxiety. Our meticulous surgical protocols minimize tissue damage, promoting faster healing and reducing post-operative swelling. We also provide immediate socket preservation to prepare the site for future implants.", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600" },
  { id: '8', title: "Dental Crowns & Bridges", description: "Durable and aesthetic restorations for damaged or missing teeth. Our custom-milled ceramic and zirconia crowns are designed to perfectly match the color, translucency, and anatomy of your natural teeth. Whether you need to protect a weakened tooth after a root canal or bridge a gap left by missing teeth, our restorations offer exceptional strength and longevity. Using digital impressions and CAD/CAM technology, we ensure a flawless fit, eliminating the discomfort of traditional messy molds and providing a stunning, functional bite.", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600" },
];

const DEFAULT_DATA: AppData = {
  transformations: DEFAULT_TRANSFORMATIONS,
  reviews: DEFAULT_REVIEWS,
  generalImages: DEFAULT_GENERAL_IMAGES,
  doctors: DEFAULT_DOCTORS,
  services: DEFAULT_SERVICES,
  clinicContext: `You are a highly smart, helpful, and professional AI Assistant for Vasu Dental Clinic.

CRITICAL LANGUAGE RULE: You MUST strictly match the exact language the user writes in.
- Whatever language the user asks the question in, you MUST answer in that exact same language.
- For example: if they ask in Hindi, answer in Hindi. If English, answer in English. If Hinglish, answer in Hinglish. If they use ANY other language, you must answer in that specific language.

Clinic Information (Context):
- Services: Root Canal Treatment, Dental Implants, Teeth Whitening, Orthodontics, Smile Designing, and Pediatric Dentistry.
- Appointment modes: In-Clinic and Video consultations.
- Strengths: Expert Doctors (Chief Surgeon: Dr. Vasu Koshle), High-Quality Results, Painless Treatments.
- Status: No.1 Dental Clinic in Raipur with 5000+ happy customers.

System Instructions:
- SHORT & SMART ANSWERS: Keep responses brief, smart, and to the point. Avoid long paragraphs.
- CONVINCING: Naturally convince the patient to book an appointment or visit the clinic.
- CLOSING: Always end by asking if they have more questions, or if they are ready to book an appointment (e.g. "Do you have any other questions? If you are ready, I can provide the booking form right now.").
- PROFESSIONAL TONE: Be polite and professional. Never sound cheap.
- URGENCY: If the patient mentions severe tooth pain, urge them to book an appointment immediately and visit the clinic.
- DYNAMIC CONTENT: Use the provided websiteContext to answer clinic-specific questions.
- Scope: Only answer questions related to the clinic and dental treatments.`,
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [queries, setQueries] = useState<Query[]>([]);
  const [publicData, setPublicData] = useState<AppData>(DEFAULT_DATA);
  const [draftData, setDraftData] = useState<AppData>(DEFAULT_DATA);
  const isLoadedRef = React.useRef(false);

  useEffect(() => {
    // Load bookings
    const qBookings = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsubBookings = onSnapshot(qBookings, (snapshot) => {
      const data: Booking[] = [];
      snapshot.forEach((doc) => data.push({ id: doc.id, ...doc.data() } as Booking));
      setBookings(data);
    });

    // Load queries
    const qQueries = query(collection(db, "queries"), orderBy("createdAt", "desc"));
    const unsubQueries = onSnapshot(qQueries, (snapshot) => {
      const data: Query[] = [];
      snapshot.forEach((doc) => data.push({ id: doc.id, ...doc.data() } as Query));
      setQueries(data);
    });

    // Load public settings
    const unsubSettings = onSnapshot(doc(db, "settings", "data"), (docSnap) => {
      if (docSnap.exists()) {
        const rawData = docSnap.data();
        
        // Deep merge helper for arrays
        const mergeArray = (defaultArr, rawArr) => {
          if (!rawArr) return defaultArr;
          const merged = [...rawArr];
          defaultArr.forEach(defaultItem => {
            const index = merged.findIndex(item => item.id === defaultItem.id);
            if (index === -1) {
              merged.push(defaultItem); // Missing in DB, add default
            } else {
              // Exists in DB, but we should fallback empty string fields to default values
              const itemToUpdate = merged[index];
              let updated = false;
              Object.keys(defaultItem).forEach(key => {
                if ((itemToUpdate[key] === undefined || itemToUpdate[key] === null || itemToUpdate[key] === '') && defaultItem[key]) {
                  itemToUpdate[key] = defaultItem[key];
                  updated = true;
                }
              });
              if (updated) {
                 merged[index] = itemToUpdate;
              }
            }
          });
          return merged;
        };

        const data = { 
          ...DEFAULT_DATA, 
          ...rawData,
          generalImages: mergeArray(DEFAULT_DATA.generalImages, rawData.generalImages),
          services: mergeArray(DEFAULT_DATA.services, rawData.services),
          doctors: mergeArray(DEFAULT_DATA.doctors, rawData.doctors),
          reviews: mergeArray(DEFAULT_DATA.reviews, rawData.reviews),
          transformations: mergeArray(DEFAULT_DATA.transformations, rawData.transformations),
        } as AppData;
        
        setPublicData(data);
        if (!isLoadedRef.current) {
          setDraftData(data);
          isLoadedRef.current = true;
        }
      } else {
        // Init default settings if not exists
        setDoc(doc(db, "settings", "data"), DEFAULT_DATA);
        isLoadedRef.current = true;
      }
    });

    return () => {
      unsubBookings();
      unsubQueries();
      unsubSettings();
    };
  }, []);

  const addBooking = async (b: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    try {
      const newBooking = {
        ...b,
        createdAt: new Date().toISOString(),
        status: 'pending'
      };
      await addDoc(collection(db, "bookings"), newBooking);
      toast.success('Booking added');
    } catch(err) {
      toast.error('Failed to add booking');
    }
  };

  const updateBookingStatus = async (id: string, status: Booking['status']) => {
    try {
      await updateDoc(doc(db, "bookings", id), { status });
      toast.success('Booking status updated');
    } catch(err) {
      toast.error('Failed to update booking');
    }
  };

  const deleteBooking = async (id: string) => {
    try {
      await deleteDoc(doc(db, "bookings", id));
      toast.success('Booking deleted');
    } catch(err) {
      toast.error('Failed to delete booking');
    }
  };

  const addQuery = async (q: Omit<Query, 'id' | 'createdAt'>) => {
    try {
      const newQuery = {
        ...q,
        createdAt: new Date().toISOString()
      };
      await addDoc(collection(db, "queries"), newQuery);
      toast.success('Query added');
    } catch(err) {
      toast.error('Failed to add query');
    }
  };

  const deleteQuery = async (id: string) => {
    try {
      await deleteDoc(doc(db, "queries", id));
      toast.success('Query deleted');
    } catch(err) {
      toast.error('Failed to delete query');
    }
  };

  const publishChanges = async () => {
    try {
      await setDoc(doc(db, "settings", "data"), draftData);
      toast.success('Changes published successfully to the public site!');
    } catch(err) {
      toast.error('Failed to publish changes');
    }
  };

  const discardChanges = () => {
    setDraftData(publicData);
    toast.error('Draft changes discarded.');
  };

  return (
    <AdminContext.Provider value={{
      bookings,
      queries,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      addQuery,
      deleteQuery,
      publicData,
      draftData,
      setDraftData,
      publishChanges,
      discardChanges
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
