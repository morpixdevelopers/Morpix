const toggler = document.getElementById("nav-toggler");
const navLinks = document.getElementById("nav-links");

toggler.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  toggler.classList.toggle("open"); // toggles X icon
});


// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll to contact
function scrollToContact(){
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
}

// Navbar smooth scroll
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({behavior:'smooth'});
  });
});

function sendMail(e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
  
    const subject = encodeURIComponent("New Contact Form Message");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
  
    window.location.href = `mailto:morpix.developers@gmail.com?subject=${subject}&body=${body}`;
  }
  