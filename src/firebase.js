
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from 'firebase/auth';





const firebaseConfig = {
  apiKey: "AIzaSyAHConmKT01Z3TEpH_05u2u4qLR4xxSRL4",
  authDomain: "mdx-login.firebaseapp.com",
  projectId: "mdx-login",
  storageBucket: "mdx-login.appspot.com",
  messagingSenderId: "490756031217",
  appId: "1:490756031217:web:41fbc88eeb7a60e5911f50",
  measurementId: "G-HQJC7M5QDZ"
};

// initialize firebase
const app = !getApps().length ? initializeApp(firebaseConfig): getApp();
let analytics;
if (typeof window !== 'undefined') {
    isSupported().then((yes) => {
        if (yes) analytics = getAnalytics(app);
    });
}

// Criar a autenticação com o google//
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export async function signInWithGooglePopup() {
try{
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
}catch (error) {
    console.error('Erro no login:', error);
    throw error;
}
}



//encerrar o login

export async function  logout() {

try {
    await signOut(auth);
}catch (error) {
    console.error('Erro ao sair:', error);
    throw error;

    }
}


export {auth, googleProvider, app, analytics}
