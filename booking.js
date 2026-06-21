import { db } from "./firebase-config.js";

import {
collection,
addDoc
}
from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


window.bookLesson = async function(){


let name =
document.getElementById("name").value;


let phone =
document.getElementById("phone").value;


let email =
document.getElementById("email").value;


let packageName =
document.getElementById("package").value;


let licence =
document.getElementById("licence").value;


let date =
document.getElementById("date").value;


let time =
document.getElementById("time").value;



// SAVE TO FIREBASE

await addDoc(collection(db,"bookings"),{


name:name,

phone:phone,

email:email,

package:packageName,

licence:licence,

date:date,

time:time,

status:"Pending",

createdAt:new Date()

});




// SEND TO WHATSAPP


let message =

`NEW BOOKING - OVERCOMMER DRIVING ACADEMY

Name: ${name}

Phone: ${phone}

Email: ${email}

Package: ${packageName}

Learner Licence: ${licence}

Date: ${date}

Time: ${time}`;



let whatsappNumber = "27714172950";



let url =

"https://wa.me/" 
+ whatsappNumber 
+ "?text=" 
+ encodeURIComponent(message);



window.open(url,"_blank");



}