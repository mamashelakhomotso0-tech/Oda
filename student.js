import { db } from "./firebase-config.js";


import {

collection,
getDocs,
query,
where

}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";




// LOAD LESSONS

async function loadLessons(){


const snapshot =
await getDocs(collection(db,"lessons"));


let result="";


snapshot.forEach((doc)=>{


let data = doc.data();


result += `

<p>
🚗 ${data.student}
<br>
Date: ${data.date}
<br>
Time: ${data.time}
</p>

<hr>

`;

});


document.getElementById("lessons").innerHTML=result;


}





// LOAD ATTENDANCE


async function loadAttendance(){


const snapshot =
await getDocs(collection(db,"attendance"));


let result="";


snapshot.forEach((doc)=>{


let data = doc.data();


result +=`

<p>

${data.student}

-

${data.status}

</p>

`;


});


document.getElementById("attendance").innerHTML=result;


}





// LOAD PAYMENTS


async function loadPayments(){


const snapshot =
await getDocs(collection(db,"payments"));


let result="";


snapshot.forEach((doc)=>{


let data = doc.data();



result +=`

<p>

💰 R${data.amount}

<br>

${data.student}

</p>

`;



});



document.getElementById("payments").innerHTML=result;


}





// LOAD CERTIFICATE


async function loadCertificate(){


const snapshot =
await getDocs(collection(db,"certificates"));



let result="";



snapshot.forEach((doc)=>{


let data = doc.data();



result +=`

<p>

🏆 Certificate Available

<br>

Certificate No:
${data.number}

</p>


`;



});



document.getElementById("certificate").innerHTML=result;


}





// PDF DOWNLOAD


window.downloadCertificate=function(){



const {jsPDF}=window.jspdf;



const pdf=new jsPDF();



pdf.setFontSize(22);


pdf.text(

"OVERCOMMER DRIVING ACADEMY",

20,

30

);



pdf.setFontSize(18);



pdf.text(

"CERTIFICATE OF COMPLETION",

20,

55

);



pdf.setFontSize(12);



pdf.text(

"This certificate confirms successful completion of driving training.",

20,

80

);



pdf.text(

"Director: PE Ramanugu",

20,

120

);



pdf.text(

"Certificate No: ODA-"+Date.now(),

20,

150

);



pdf.save(

"Overcommer_Certificate.pdf"

);



};






// LOGOUT


window.logout=function(){


window.location.href="login.html";


};





loadLessons();

loadAttendance();

loadPayments();

loadCertificate();