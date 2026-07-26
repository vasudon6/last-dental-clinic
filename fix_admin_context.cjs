const fs = require('fs');
let code = fs.readFileSync('src/store/AdminContext.tsx', 'utf8');

// Insert imports
const importsToInsert = `import { collection, doc, onSnapshot, setDoc, addDoc, deleteDoc, updateDoc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
`;
code = code.replace("import toast from 'react-hot-toast';", "import toast from 'react-hot-toast';\n" + importsToInsert);

// Find the AdminProvider definition and replace it
const providerStart = code.indexOf('export function AdminProvider({ children }: { children: React.ReactNode }) {');
const providerEnd = code.indexOf('export function useAdmin() {');

const providerCode = `export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [queries, setQueries] = useState<Query[]>([]);
  const [publicData, setPublicData] = useState<AppData>(DEFAULT_DATA);
  const [draftData, setDraftData] = useState<AppData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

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
        const data = { ...DEFAULT_DATA, ...docSnap.data() } as AppData;
        setPublicData(data);
        if (!isLoaded) {
          setDraftData(data);
          setIsLoaded(true);
        }
      } else {
        // Init default settings if not exists
        setDoc(doc(db, "settings", "data"), DEFAULT_DATA);
        setIsLoaded(true);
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

`;

code = code.substring(0, providerStart) + providerCode + code.substring(providerEnd);
fs.writeFileSync('src/store/AdminContext.tsx', code);
