import { auth } from "./firebase-config.js";

import {
signInWithEmailAndPassword,
sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.login = function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

if(email === "" || password === ""){

document.getElementById("message").innerHTML =
"Please enter email and password.";

return;

}

signInWithEmailAndPassword(auth, email, password)

.then((userCredential) => {

const user = userCredential.user;

document.getElementById("message").innerHTML =
"Login successful...";

if(user.email === "admin@overcommer.co.za"){

window.location.href = "admin.html";

}else{

window.location.href = "student.html";

}

})

.catch((error) => {

document.getElementById("message").innerHTML =
error.message;

});

};


window.resetPassword = function () {

const email =
document.getElementById("email").value;

if(email === ""){

document.getElementById("message").innerHTML =
"Enter your email first.";

return;

}

sendPasswordResetEmail(auth, email)

.then(() => {

document.getElementById("message").innerHTML =
"Password reset email sent.";

})

.catch((error) => {

document.getElementById("message").innerHTML =
error.message;

});

};