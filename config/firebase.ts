// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { Platform } from "react-native";
import { initializeAuth, getReactNativePersistence, getAuth, Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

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

// Authentication - use platform-specific persistence
let auth: Auth;
if (Platform.OS === "web") {
  // Web uses browser's built-in persistence
  auth = getAuth(app);
} else {
  // Native uses AsyncStorage for persistence
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
}

export { auth };

// Firestore database
export const firestore = getFirestore(app);