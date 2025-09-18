// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, getDocs } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Настройки Firebase (замените на свои!)
const firebaseConfig = {
    apiKey: "AIzaSyD4Njf2NTwBizCV3TRkGgqh0Z1pjnY_d2c",
    authDomain: "students-8cf95.firebaseapp.com",
    databaseURL: "https://students-8cf95-default-rtdb.firebaseio.com",
    projectId: "students-8cf95",
    storageBucket: "students-8cf95.firebasestorage.app",
    messagingSenderId: "420321973310",
    appId: "1:420321973310:web:075287c9d9c887b6b4ad6f",
    measurementId: "G-GH01N5NXZ5"
};

// init
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const studentsCol = collection(db, "students");

const snapshot = await getDocs(studentsCol);
snapshot.forEach(doc => console.log(doc.id, doc.data()));
// Класс Student
class Student {
    #name;
    #id;
    #grades

    constructor(id, name) {
        this.#id = id;
        this.#name = name;
    }
    

    render(parent) {
        const div = document.createElement("div");
        const grade = document.createElement("button")
        div.textContent = this.#name;
        grade.textContent = 'Добавить оценку'
        
        // grade.addEventListener('click', function() {
        //     let gradeInput = prompt('введите оценку')
            

        // const docs = snapshot.docs;

        // for (let i = 0; i < docs.length; i++) {
        //     const doc = docs[i];
            
        //     if (doc.data().name = div.textContent) {
        //         doc.data().push(grade)
                
        //     }
        // }

            
            


        


        parent.appendChild(div);
        // parent.appendChild(grade)
        
        
    }
}









// Работа с DOM и Firebase
const studentsDiv = document.getElementById("students");
const form = document.getElementById("studentForm");
const input = document.getElementById("studentName");

// Добавление нового студента
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    // функция Firebase для добавления документа в коллекцию
    await addDoc(studentsCol, { name });
    input.value = "";
});

// вывод студентов
// onSnapshot-функция Firebase, создающая "живое" подключение к коллекции
// snapshot - копия данных из Firebase
onSnapshot(studentsCol, (snapshot) => {
    studentsDiv.innerHTML = "";
    snapshot.forEach(docSnap => {
        // метод, возвращающий данные документа как JavaScript объект
        const data = docSnap.data();
        const student = new Student(docSnap.id, data.name);
        student.render(studentsDiv);
    });
});



