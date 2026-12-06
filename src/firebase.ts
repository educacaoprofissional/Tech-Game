// Importações do Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuração do projeto Tech-Game
const firebaseConfig = {
  apiKey: "AIzaSyBn2JT3aBuysrpRZc4bOetUGwn5l0oisbE",
  authDomain: "tech-game-866d6.firebaseapp.com",
  projectId: "tech-game-866d6",
  storageBucket: "tech-game-866d6.firebasestorage.app",
  messagingSenderId: "641543270115",
  appId: "1:641543270115:web:60c1489d87a39d3cf01fd6"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);

// Inicialização da autenticação
export const auth = getAuth(app);
