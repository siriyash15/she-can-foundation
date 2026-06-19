import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBn72bFixxsNLi54WMqpSn0mtsNNpM-YQ8",
  authDomain: "webpage-49f3a.firebaseapp.com",
  projectId: "webpage-49f3a",
  storageBucket: "webpage-49f3a.firebasestorage.app",
  messagingSenderId: "791149172581",
  appId: "1:791149172581:web:1a2c2c4a694d114369738c",
  measurementId: "G-CKDS59CRM5"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);