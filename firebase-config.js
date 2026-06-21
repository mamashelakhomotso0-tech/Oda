import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { 
getAuth 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { 
getFirestore 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { 
getStorage 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


const firebaseConfig = {

apiKey: "AIzaSyA1b1_OOKdG3zspoO37PlE68mFKTB6VLtk",

authDomain: "overcommerdrivingacademy-1e325.firebaseapp.com",

projectId: "overcommerdrivingacademy-1e325",

storageBucket: "overcommerdrivingacademy-1e325.firebasestorage.app",

messagingSenderId: "239481844344",

appId: "1:239481844344:web:460899795d95986327338d",

measurementId: "G-QS2H5T3F2L"

};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);