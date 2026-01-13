$(document).ready(function(){
  $('.review-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1024, // below 1024px
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768, // below 768px (tablet)
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480, // below 480px (mobile)
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false // optional, hides arrows on small screens
        }
      }
    ]
  });
});


  window.addEventListener("scroll", () => {
  const nav = document.querySelector("header");

  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
 $(document).on("click", ".nav-menu", function(){
        $(this).toggleClass("active")
        $(".nav-link_wrap").toggleClass("active")
  
        })


const search = document.getElementById("search");
const dropdown = document.getElementById("dropdown");
const options = document.querySelectorAll(".shop-option");
const products = document.querySelectorAll(".shop-card");

// show dropdown on focus
search.addEventListener("focus", () => {
  dropdown.style.display = "block";
});

// hide dropdown on outside click
document.addEventListener("click", (e) => {
  if (!search.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.style.display = "none";
  }
});

// live search typing
search.addEventListener("keyup", () => {
  let value = search.value.toLowerCase();

  // filter dropdown options
  options.forEach(opt => {
    let name = opt.dataset.name.toLowerCase();
    opt.style.display = name.includes(value) || name === "all" ? "flex" : "none";
  });

  // filter products
  products.forEach(product => {
    let name = product.dataset.name?.toLowerCase() || "";
    product.style.display = name.includes(value) || value === "" ? "flex" : "none";
  });
});

// click on dropdown option
options.forEach(opt => {
  opt.addEventListener("click", () => {
    let value = opt.dataset.name;
    search.value = value;
    dropdown.style.display = "none";

    if (value.toLowerCase() === "all") {
      // show all products
      products.forEach(product => product.style.display = "flex");
    } else {
      // filter by category
      products.forEach(product => {
        let name = product.dataset.name?.toLowerCase() || "";
        product.style.display = name === value.toLowerCase() ? "flex" : "none";
      });
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const itemsPerPage = 8; // how many items per page
  const items = document.querySelectorAll(".shop-wrap .shop-card");
  const pageCount = Math.ceil(items.length / itemsPerPage);
  const pagination = document.getElementById("pagination");

  function showPage(page) {
    items.forEach((item, index) => {
      item.style.display =
        index >= (page - 1) * itemsPerPage && index < page * itemsPerPage
          ? "flex"
          : "none";
    });

    // highlight active button
    document.querySelectorAll("#pagination button").forEach((btn, idx) => {
      btn.classList.toggle("active", idx + 1 === page);
    });
  }

  // create pagination buttons
  for (let i = 1; i <= pageCount; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.addEventListener("click", () => showPage(i));
    pagination.appendChild(btn);
  }

  // show first page by default
  showPage(1);
});




