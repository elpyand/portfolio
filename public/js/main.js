/*humberger*/
document
  .getElementById("hamburger")
  .addEventListener("click", function () {
    document.querySelector(".navbar ul").classList.toggle("show");
  });

/*animasi scroll*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelectorAll("nav ul li a")
      .forEach((item) => item.classList.remove("active"));
    this.classList.add("active");
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 50,
        behavior: "smooth",
      });
    }
  });
});

/* Swiper */
var swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  centeredSlides: true,
  spaceBetween: 100,
  initialSlide: 1,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

/* Navbar Scroll Effect */
window.addEventListener("scroll", function () {
  var navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/*Pemutar video*/
document.addEventListener("DOMContentLoaded", function () {
  const pemutarVideo = document.querySelector(".pemutar-video");
  const playButton = document.querySelector(".play-button"); // Ambil tombol yang ada

  let currentVideo = null;
  let currentVideoSrc = null;

  const defaultImage = document.querySelector(".teaser-ombus"); // Gambar default
  pemutarVideo.style.backgroundImage = `url('${defaultImage.src}')`;
  pemutarVideo.style.backgroundSize = "cover";
  pemutarVideo.style.backgroundPosition = "center";
  currentVideoSrc = defaultImage.getAttribute("data-video");

  document.querySelectorAll(".content-port img").forEach((img) => {
    img.addEventListener("click", function () {
      const imgSrc = this.src;
      const videoSrc = this.getAttribute("data-video");

      if (currentVideo) {
        currentVideo.remove();
        currentVideo = null;
        pemutarVideo.appendChild(playButton); // Tampilkan lagi play button
      }
      
      pemutarVideo.style.backgroundImage = `url('${imgSrc}')`;
      currentVideoSrc = videoSrc;

      playButton.style.display = currentVideoSrc ? "block" : "none";
    });
  });

  playButton.addEventListener("click", function () {
    if (!currentVideoSrc) return;
    const video = document.createElement("video");
    video.src = currentVideoSrc;
    video.controls = true;
    video.autoplay = true;
    video.style.width = "100%";
    video.style.height = "100%";
    video.style.objectFit = "cover";
    video.style.borderRadius = "15px";

    pemutarVideo.innerHTML = "";
    pemutarVideo.appendChild(video);
    currentVideo = video;
  });
});

/* jQuery Form Submission */
$(document).ready(function () {
  $("#formKontak").submit(function (e) {
    e.preventDefault();
    let nama = $("#nama").val().trim();
    let email = $("#email").val().trim();
    let hp = $("#hp").val().trim();
    let pesan = $("#pesan").val().trim();
    let errorMsg = "";

    if (!nama || !email || !hp || !pesan) {
      errorMsg = "Semua field wajib diisi.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errorMsg = "Format email tidak valid.";
    } else if (!/^[0-9]+$/.test(hp)) {
      errorMsg = "Nomor handphone hanya boleh angka.";
    }

    if (errorMsg) {
      $("#error").text(errorMsg).show();
    } else {
      $("#error").hide();
      // Mengirim data ke server Express
      $.ajax({
        type: "POST",
        url: "/contact", // URL diubah ke route Express
        contentType: "application/json",
        data: JSON.stringify({
          nama: nama,
          email: email,
          hp: hp,
          pesan: pesan,
        }),
        success: function (response) {
          alert(response.message); // Menampilkan pesan sukses dari server
          $("#formKontak")[0].reset();
        },
        error: function (xhr) {
          // Menampilkan pesan error dari server
          $("#error").text(xhr.responseJSON.message).show();
        },
      });
    }
  });
});

/* Dynamic Year */
document.getElementById("year").textContent = new Date().getFullYear();

// public/js/script.js

// Ambil elemen Swiper dan jumlah data dari atribut data-count
const testimoniContainer = document.querySelector('.testimoni-swiper');
const testimoniCount = parseInt(testimoniContainer.dataset.count) || 0;

// Tentukan ambang batas minimum slide untuk loop
const loopThreshold = 3; 

// Inisialisasi Swiper untuk Testimoni dengan logika kondisional
var testimoniSwiper = new Swiper('.testimoni-swiper', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 'auto',
  
  loop: testimoniCount > loopThreshold ? true : false,
  
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: true,
  },

  autoplay: testimoniCount > loopThreshold ? {
    delay: 0,
    disableOnInteraction: false,
  } : false,

  speed: 5000,
  allowTouchMove: true,

  pagination: {
    el: '.testimoni-pagination',
    clickable: true,
  },

  // Tambahkan breakpoints supaya rapi
  breakpoints: {
    320: {   // mobile kecil
      slidesPerView: 1,
      spaceBetween: 10,
    },
    768: {   // tablet
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {  // desktop
      slidesPerView: 3,
      spaceBetween: 30,
    }
  }
});