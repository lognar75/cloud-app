import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';

// 파이어베이스 API를 활용하여 웹 서비스를 제공받기 위한 초기화 작업.
// 변수 앞에 export를 붙여서 외부에서 사용 가능하도록 구현함.
  const firebaseConfig = {
    apiKey: "AIzaSyAw0vkA1yLVSl68EfEUsSAFaLYudMmHpkw",
    authDomain: "kosmo25-37fc6.firebaseapp.com",
    projectId: "kosmo25-37fc6",
    storageBucket: "kosmo25-37fc6.firebasestorage.app",
    messagingSenderId: "494991602453",
    appId: "1:494991602453:web:519e92e393750fa6522f1c"
  };

  // Initialize Firebase
  // 변수(app) 앞에 export를 붙여서 외부(html, js)에서 사용 가능하도록 구현함.
  export const app = initializeApp(firebaseConfig);