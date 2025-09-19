import { initializeApp } from "firebase/app";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import {
    getFirestore,
    collection,
    addDoc
} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyB1ci-vSSBs17dpYhrkOCG1SnOGbxoWgt0",
    authDomain: "netflix-clone-a16e5.firebaseapp.com",
    projectId: "netflix-clone-a16e5",
    storageBucket: "netflix-clone-a16e5.firebasestorage.app",
    messagingSenderId: "695287772415",
    appId: "1:695287772415:web:9c75e95894734f01e108ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};

const logout = () => {
    signOut(auth);
};

export { auth, db, login, signup, logout };
