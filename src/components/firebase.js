// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCU4lrGK_dJ7PzACO3Rrpy9FtGRUEjFnbo",
  authDomain: "student-lms-f6b58.firebaseapp.com",
  projectId: "student-lms-f6b58",
  storageBucket: "student-lms-f6b58.firebasestorage.app",
  messagingSenderId: "259724649771",
  appId: "1:259724649771:web:bffcf5079feb8bcdd0d16e",
  measurementId: "G-GN9E3CCF8Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
