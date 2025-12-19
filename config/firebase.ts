// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvfdWT1LBmVS9SsoYG-FEV_lNDYA3q55Q",
  authDomain: "exptrack-3b242.firebaseapp.com",
  projectId: "exptrack-3b242",
  storageBucket: "exptrack-3b242.firebasestorage.app",
  messagingSenderId: "681115577578",
  appId: "1:681115577578:web:c562d7e636493af462fb93"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//authentication
export const auth = initializeAuth(app,{
     persistence: getReactNativePersistence(AsyncStorage)
});
//db
export const firestore=getFirestore(app);