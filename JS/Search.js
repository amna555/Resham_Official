//For Tabs Switching//
//Dummy data arrays (replace with actual API or db)
const productResults = Array(100).fill("Product");
const categoryResults = Array(6).fill("Category");
const pageResults = Array(3).fill("Pages");

const headings = document.querySelectorAll(".tab-heading");
const contents = document.querySelectorAll(".tab-content");
const resultCount = document.getElementById("resultCount");
const filterHeading = document.getElementById("filterHeading");

headings.forEach(heading =>{
  heading.addEventListener("click",()=>{
    const tab = heading.getAttribute("data-tab");

    //Remove active classess
    headings.forEach(h =>h.claasList.remove("active"));
    contents.forEach(c => c.style.display = "none");

    //Activate clicked tab
    heading.classList.add("active");
    const contentDiv = document.getElementById(tab);
    contentDiv.style.display = "block";

    //Update result count dynamically
    let count = 0;
    if(tab === "products") count = productResults.length;
    else if (tab === "categories") count = categoryResults.length;
    else if (tab === "pages") count = pageResults.length;

    resultCount.textContent = `Showing ${count} result${count !== 1 ? "s":""}`;

    //Show/hide filter heading
    if (tab === "products"){
      filterHeading.style.display = "block";
    }
    else{
      filterHeading.style.display = "none";
    }
  });
});

//Trigger Initial Count
resultCount.textContent = `Showing ${productResults.length} results`;
filterHeading.style.display = "block"; //Show Initially for products

function removePriceFilter(){
  const priceLabel = document.getElementById("priceLabel");
  priceLabel.style.display = "none";

  //Optional: reset price slider values here
  console.log("Price filter removed");
}

function resetAllFilters() {
  // Hide price label
  const priceLabel = document.getElementById("priceLabel");
  priceLabel.style.display = "none";

  // Reset other filters if you have (like checkboxes, sliders, etc.)
  console.log("All filters reset");

  // Optionally reset slider values here
}
function toggleFilter(header) {
  const content = header.nextElementSibling;
  const icon = header.querySelector('.toggle-icon');

  if (content.style.display === "block") {
    content.style.display = "none";
    icon.textContent = "+";
  } else {
    content.style.display = "block";
    icon.textContent = "−";
  }
}

function toggleSection(header) {
  const content = header.nextElementSibling;
  const icon = header.querySelector(".toggle-icon");
  content.classList.toggle("active");
  icon.textContent = content.classList.contains("active") ? "−" : "+";
}

//Slider
const minRange = document.getElementById("min-range");
const maxRange = document.getElementById("max-range");
const minValueDisplay = document.getElementById("min-value");
const maxValueDisplay = document.getElementById("max-value");

minRange.addEventListener("input",()=>{
  if(parseInt(minRange.value) > parseInt(maxRange.value)-100){
    minRange.value = maxRange.value - 100;
  }
  minValueDisplay.textContent = minRange.value;
});

maxRange.addEventListener("input",()=>{
  if(parseInt(maxRange.value) < parseInt(minRange.value)+100){
    maxRange.value = parseInt(minRange.value) + 100;
  }

  maxValueDisplay.textContent = maxRange.value;
});

//Slider
const minSlider = document.getElementById('rangeMin');
const maxSlider = document.getElementById('rangeMax');
minSlider.addEventListener('input', () => {
  if (parseInt(minSlider.value) >= parseInt(maxSlider.value)) {
    minSlider.value = maxSlider.value - 1;
  }
});

maxSlider.addEventListener('input', () => {
  if (parseInt(maxSlider.value) <= parseInt(minSlider.value)) {
    maxSlider.value = parseInt(minSlider.value) + 1;
  }
});



