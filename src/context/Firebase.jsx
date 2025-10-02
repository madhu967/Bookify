import { createContext, useContext, useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  updateProfile,
  signOut,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp, query, where } from "firebase/firestore";

// 1️⃣ Create context
const FirebaseContext = createContext(null);
export const useFirebase = () => useContext(FirebaseContext);

// 2️⃣ Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDaHjxS-dyxW3jtPfDnVLyCusWBRcph-YQ",
  authDomain: "login-b417d.firebaseapp.com",
  projectId: "login-b417d",
  storageBucket: "login-b417d.firebasestorage.app",
  messagingSenderId: "1051872889222",
  appId: "1:1051872889222:web:d040471c13cf91d5c64407",
  measurementId: "G-28FLPQB7RQ",
};

// 3️⃣ Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const firestore = getFirestore(firebaseApp);
const googleProvider = new GoogleAuthProvider();

// 4️⃣ Provider
export const FirebaseProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
    });
    return () => unsubscribe();
  }, []);

  // Signup with email/password
  const signup = async (email, password, name) => {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(res.user, { displayName: name });
    return res.user;
  };

  // Login with email/password
  const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  // Login with Google with account-exists handling
  const loginWithGoogle = async () => {
    try {
      return await signInWithPopup(auth, googleProvider);
    } catch (error) {
      if (error.code === "auth/account-exists-with-different-credential") {
        const email = error.customData.email;
        const methods = await fetchSignInMethodsForEmail(auth, email);
        throw new Error(
          `An account already exists with email ${email}. Please login using: ${methods.join(", ")}`
        );
      }
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
  };

  // Update profile
  const updateUserProfile = async ({ displayName, photoURL }) => {
    if (!auth.currentUser) return;
    await updateProfile(auth.currentUser, { displayName, photoURL });
    setUser({ ...auth.currentUser });
  };

  // Create new book listing
  const createBook = async (name, isbn, price, coverFile) => {
    const formData = new FormData();
    formData.append("file", coverFile);
    formData.append("upload_preset", "book_covers");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dk6ewm6o3/image/upload",
      { method: "POST", body: formData }
    );
    if (!res.ok) throw new Error("Cloudinary upload failed");

    const data = await res.json();
    const imageUrl = data.secure_url;
    const sellerName = user?.displayName || "Unknown";

    const docRef = await addDoc(collection(firestore, "books"), {
      name,
      isbn,
      price,
      cover: imageUrl,
      createdAt: serverTimestamp(),
      seller: sellerName,
      ownerEmail: user?.email || null,
    });
    return docRef;
  };

  // List all books
  const listAllBooks = async () => {
    const snapshot = await getDocs(collection(firestore, "books"));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  };

  // ✅ Place order
  const placeOrder = async (book) => {
    if (!user) throw new Error("You must be logged in to place an order.");

    const { id, name, price, seller, cover, ownerEmail } = book;

    const orderRef = await addDoc(collection(firestore, "orders"), {
      bookId: id,
      name,
      price,
      seller,
      cover,
      buyerEmail: user.email,
      ownerEmail: ownerEmail || null,
      createdAt: serverTimestamp(),
    });

    return orderRef;
  };

  // ✅ List orders of logged-in user
  const listMyOrders = async () => {
    if (!user) return [];
    const q = query(collection(firestore, "orders"), where("buyerEmail", "==", user.email));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  };

  const isLoggedIn = !!user;

  return (
    <FirebaseContext.Provider
      value={{
        signup,
        login,
        loginWithGoogle,
        logout,
        isLoggedIn,
        user,
        updateUserProfile,
        createBook,
        listAllBooks,
        placeOrder,
        listMyOrders,
        firestore,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};
