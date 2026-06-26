import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBDkxEpAfbvaZ0pjCfFH_3SgXepxaTgeLc",
  authDomain: "ai-placement-coach.firebaseapp.com",
  projectId: "ai-placement-coach",
  storageBucket: "ai-placement-coach.firebasestorage.app",
  messagingSenderId: "182253867385",
  appId: "1:182253867385:web:b7980ab7e3d475820cdfa8",
  measurementId: "G-FKWFWYJS4L"
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);