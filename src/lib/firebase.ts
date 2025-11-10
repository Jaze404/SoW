// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBT-RODEQf3tUtn-MVeb56JkMadyamfQYs",
  authDomain: "konkani-88ef2.firebaseapp.com",
  projectId: "konkani-88ef2",
  storageBucket: "konkani-88ef2.firebasestorage.app",
  messagingSenderId: "37353493283",
  appId: "1:37353493283:web:0502e1343d76fd82a03296",
  measurementId: "G-BFBNCF5NHT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only on client side)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };






