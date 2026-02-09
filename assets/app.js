// hero section
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) %
    slides.length;

    slides[currentSlide].classList.add("active");
}, 3000); 

// onclick go to section
function showSection(sectionid) {
    const sections = document.querySelectorAll("section")
    // Hide all sections
    sections.forEach(section => {
        section.style.display = "none";
    });
    // shows the sections
    document.getElementById(sectionid).style.display = "block";
    // scrolls to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}
// show homesection on page load
document.addEventListener("DOMContentLoaded", () => {
    showSection('home')
})

// validation
const eventForm = document.getElementById("eventForm")  
const fullName = document.getElementById("fullName")
const phone = document.getElementById("phone");
const eventType = document.getElementById("eventType");
const yourVenue = document.getElementById("yourVenue");
const resident = document.getElementById("resident")
const email = document.getElementById("email");
const eventDate = document.getElementById("eventDate");




const nameError = document.getElementById("nameError")
const phoneError = document.getElementById("phoneError")
const eventError = document.getElementById("eventError")
const venueError = document.getElementById("venueError")
const residentError = document.getElementById("residentError")
const emailError = document.getElementById("emailError")
const dateError = document.getElementById("dateError");



eventForm.addEventListener("submit", function(e){
    e.preventDefault()
    let isvalid = true;
    
    if (fullName.value.trim() === ""){
        nameError.textContent = 'Name field cannot be empty';
        isvalid = false;
    } else{
        nameError.textContent = "";
    }
    if (eventType.value.trim() === ""){
        eventError.textContent = 'Event-type field cannot be empty';
        isvalid = false;
    }  else{
        eventError.textContent = "";
    }
    if (yourVenue.value.trim() === ""){
        venueError.textContent = 'Venue field cannot be empty';
        isvalid = false;
    }  else{
        venueError.textContent = "";
    }
    if (resident.value.trim() === ""){
        residentError.textContent = 'customers location field cannot be empty';
        isvalid = false;
    }  else{
        residentError.textContent = "";
    }
    if (eventDate.value.trim() === ""){
        dateError.textContent = 'Name field cannot be empty';
        isvalid = false;
    }  else{
        dateError.textContent = "";
    }
    if (email.value.trim() === ""){
        emailError.textContent = 'Email field cannot be empty';
        isvalid = false;
    }  else{
        emailError.textContent = "";
    }
    if (phone.value.trim() === ""){
        phoneError.textContent = 'Phone Number field cannot be empty';
        isvalid = false;
    }  else{
        phoneError.textContent = "";
    }
    if (isvalid) {
        alert("Form submitted succefully"); 
        eventForm.reset();
    }
})


function openModal(img) {
    const modal = document.getElementById("modal");
    const modalImgage = document.getElementById("modalImage");
    modal.style.display = "flex";
    modalImgage.src = img.src;
 }
 function closeModal() {
     document.getElementById("modal").style.display = "none"
 }
