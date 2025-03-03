// Import necessary Firebase modules for v9+
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Import your secrets/config from your constants or secret file
import * as secret from "../controllers/secrets";

// Use the firebaseConfig from your secrets
const firebaseConfig = secret.firebaseConfig;

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db }; // Export Firestore to use in other files
