/* ==========================================
   EMPLOYEE REGISTRATION PORTAL
   Project 4 - Form Validation
========================================== */

const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const gender = document.getElementById("gender");
const country = document.getElementById("country");
const city = document.getElementById("city");
const postalCode = document.getElementById("postalCode");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const profilePic = document.getElementById("profilePic");
const terms = document.getElementById("terms");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const successMessage = document.getElementById("successMessage");

/* ==============================
   REGULAR EXPRESSIONS
=================================*/

const nameRegex = /^[A-Za-z\s]{3,}$/;
const usernameRegex = /^[A-Za-z0-9_]{4,20}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(\+92|0)3\d{9}$/;
const cityRegex = /^[A-Za-z\s]{2,}$/;
const postalRegex = /^\d{5}$/;

/* ==============================
   HELPER FUNCTIONS
=================================*/

function showError(id, message){

    document.getElementById(id).textContent = message;

}

function clearError(id){

    document.getElementById(id).textContent = "";

}

function validField(input){

    input.classList.remove("invalid");
    input.classList.add("valid");

}

function invalidField(input){

    input.classList.remove("valid");
    input.classList.add("invalid");

}

/* ==============================
   FULL NAME
=================================*/

fullName.addEventListener("input", ()=>{

    if(!nameRegex.test(fullName.value.trim())){

        showError("nameError","Enter a valid full name.");

        invalidField(fullName);

    }else{

        clearError("nameError");

        validField(fullName);

    }

});

/* ==============================
   USERNAME
=================================*/

username.addEventListener("input",()=>{

    if(!usernameRegex.test(username.value.trim())){

        showError("usernameError","Username must be 4-20 characters.");

        invalidField(username);

    }else{

        clearError("usernameError");

        validField(username);

    }

});

/* ==============================
   EMAIL
=================================*/

email.addEventListener("input",()=>{

    if(!emailRegex.test(email.value.trim())){

        showError("emailError","Invalid email address.");

        invalidField(email);

    }else{

        clearError("emailError");

        validField(email);

    }

});

/* ==============================
   PHONE
=================================*/

phone.addEventListener("input",()=>{

    if(!phoneRegex.test(phone.value.trim())){

        showError("phoneError","Enter a valid Pakistani phone number.");

        invalidField(phone);

    }else{

        clearError("phoneError");

        validField(phone);

    }

});

/* ==============================
   DATE OF BIRTH (18+)
=================================*/

dob.addEventListener("change",()=>{

    const birth = new Date(dob.value);

    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    const month = today.getMonth() - birth.getMonth();

    if(month < 0 || (month === 0 && today.getDate() < birth.getDate())){

        age--;

    }

    if(age < 18){

        showError("dobError","Employee must be at least 18 years old.");

        invalidField(dob);

    }else{

        clearError("dobError");

        validField(dob);

    }

});

/* ==============================
   GENDER
=================================*/

gender.addEventListener("change",()=>{

    if(gender.value===""){

        showError("genderError","Please select gender.");

        invalidField(gender);

    }else{

        clearError("genderError");

        validField(gender);

    }

});

/* ==============================
   COUNTRY
=================================*/

country.addEventListener("change",()=>{

    if(country.value===""){

        showError("countryError","Select a country.");

        invalidField(country);

    }else{

        clearError("countryError");

        validField(country);

    }

});

/* ==============================
   CITY
=================================*/

city.addEventListener("input",()=>{

    if(!cityRegex.test(city.value.trim())){

        showError("cityError","Enter a valid city.");

        invalidField(city);

    }else{

        clearError("cityError");

        validField(city);

    }

});

/* ==============================
   POSTAL CODE
=================================*/

postalCode.addEventListener("input",()=>{

    if(!postalRegex.test(postalCode.value.trim())){

        showError("postalError","Postal code must contain 5 digits.");

        invalidField(postalCode);

    }else{

        clearError("postalError");

        validField(postalCode);

    }

});

/* ==============================
   PASSWORD STRENGTH
=================================*/

password.addEventListener("input",()=>{

    let score = 0;

    const value = password.value;

    if(value.length >= 8) score++;
    if(/[A-Z]/.test(value)) score++;
    if(/[a-z]/.test(value)) score++;
    if(/[0-9]/.test(value)) score++;
    if(/[!@#$%^&*(),.?":{}|<>]/.test(value)) score++;

    if(score <= 2){

        strengthBar.style.width="30%";
        strengthBar.style.background="#dc2626";
        strengthText.textContent="Weak Password";

    }
    else if(score <=4){

        strengthBar.style.width="70%";
        strengthBar.style.background="#f59e0b";
        strengthText.textContent="Medium Password";

    }
    else{

        strengthBar.style.width="100%";
        strengthBar.style.background="#16a34a";
        strengthText.textContent="Strong Password";

    }

});

/* ==============================
   CONFIRM PASSWORD
=================================*/

confirmPassword.addEventListener("input",()=>{

    if(password.value !== confirmPassword.value){

        showError("confirmPasswordError","Passwords do not match.");

        invalidField(confirmPassword);

    }else{

        clearError("confirmPasswordError");

        validField(confirmPassword);

    }

});

/* ==============================
   IMAGE VALIDATION
=================================*/

profilePic.addEventListener("change",()=>{

    if(profilePic.files.length===0){

        clearError("imageError");

        return;

    }

    const file = profilePic.files[0];

    const allowed = ["image/jpeg","image/png"];

    if(!allowed.includes(file.type)){

        showError("imageError","Only JPG and PNG files are allowed.");

        profilePic.value="";

    }else{

        clearError("imageError");

    }

});

/* ==============================
   FORM SUBMIT
=================================*/

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    if(

        !nameRegex.test(fullName.value.trim()) ||
        !usernameRegex.test(username.value.trim()) ||
        !emailRegex.test(email.value.trim()) ||
        !phoneRegex.test(phone.value.trim()) ||
        gender.value==="" ||
        country.value==="" ||
        !cityRegex.test(city.value.trim()) ||
        !postalRegex.test(postalCode.value.trim()) ||
        password.value.length < 8 ||
        password.value !== confirmPassword.value ||
        !terms.checked

    ){

        if(!terms.checked){

            showError("termsError","Please accept Terms & Conditions.");

        }

        successMessage.style.color="#dc2626";

        successMessage.textContent="Please fix all errors before submitting.";

        return;

    }

    clearError("termsError");

    successMessage.style.color="#16a34a";

    successMessage.textContent="🎉 Registration Successful!";

    form.reset();

    strengthBar.style.width="0";

    strengthText.textContent="";

    document.querySelectorAll(".valid").forEach(field=>{

        field.classList.remove("valid");

    });

});