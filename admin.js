import { db } from "./firebase-config.js";

import {
collection,
addDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.registerStudent = async function(){

const name =
document.getElementById("studentName").value;

const email =
document.getElementById("studentEmail").value;

const phone =
document.getElementById("studentPhone").value;

await addDoc(collection(db,"students"),{

name:name,
email:email,
phone:phone,
createdAt:new Date()

});

alert("Student Registered Successfully");

};

window.savePayment = async function(){

const student =
document.getElementById("paymentStudent").value;

const amount =
document.getElementById("paymentAmount").value;

await addDoc(collection(db,"payments"),{

student:student,
amount:amount,
date:new Date()

});

alert("Payment Saved");

};

window.saveAttendance = async function(){

const student =
document.getElementById("attendanceStudent").value;

const status =
document.getElementById("attendanceStatus").value;

await addDoc(collection(db,"attendance"),{

student:student,
status:status,
date:new Date()

});

alert("Attendance Saved");

};

window.saveLesson = async function(){

const student =
document.getElementById("lessonStudent").value;

const date =
document.getElementById("lessonDate").value;

const time =
document.getElementById("lessonTime").value;

await addDoc(collection(db,"lessons"),{

student:student,
date:date,
time:time

});

alert("Lesson Scheduled");

};

window.generateCertificate = async function(){

const student =
document.getElementById("certificateStudent").value;

await addDoc(collection(db,"certificates"),{

student:student,
issued:true,
date:new Date()

});

alert("Certificate Generated");

};