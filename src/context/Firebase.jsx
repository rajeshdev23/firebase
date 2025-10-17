import { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, set, ref } from "firebase/database";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword
} from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

const firebaseConfig = {
  apiKey: "AIzaSyC9_W0HJf2m49mVTMDFMn-nGwCLj9U16Xs",
  authDomain: "authentication-98e85.firebaseapp.com",
  projectId: "authentication-98e85",
  storageBucket: "authentication-98e85.firebasestorage.app",
  messagingSenderId: "500741668348",
  appId: "1:500741668348:web:688a4439064a627f2d0679",
  databaseURL: "https://authentication-98e85-default-rtdb.firebaseio.com/"
};

export const firebaseApp = initializeApp(firebaseConfig);
const FirebaseAuth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

const FirebaseContext = createContext(null);
export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = (props) => {

  // Signup with email & password and save user in Realtime Database
  const signupUserWithEmailAndPassword = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(FirebaseAuth, email, password);
    const user = result.user;

    // Save user info in Realtime Database
    await set(ref(database, `users/${user.uid}`), {
      uid: user.uid,
      name: name,
      email: email
    });

    return result;
  };

  // Sign in with email & password
  const signInWithEmail = (email, password) => {
    return firebaseSignInWithEmailAndPassword(FirebaseAuth, email, password);
  };

  // Signup/sign in with Google
  const signupWithGoogle = async () => {
    const result = await signInWithPopup(FirebaseAuth, googleProvider);
    const user = result.user;

    // Save Google user in Realtime Database (optional if not already present)
    await set(ref(database, `users/${user.uid}`), {
      uid: user.uid,
      name: user.displayName,
      email: user.email
    });

    return result;
  };

  // Generic putData method
  const putData = (key, data) => set(ref(database, key), data);

  return (
    <FirebaseContext.Provider
      value={{ signupUserWithEmailAndPassword, signInWithEmail, signupWithGoogle, putData }}
    >
      {props.children}
    </FirebaseContext.Provider>
  );
};
