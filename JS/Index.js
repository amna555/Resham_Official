const toggleButton = document.getElementById("menu-toggle"); 
const navLinks = document.getElementById("nav-links"); 
toggleButton.addEventListener("click", () => { navLinks.classList.toggle("show"); });

const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(
    item =>
        {
        item.addEventListener('click', () =>
            {
                menuItems.forEach(i =>i.classList.remove('active'));
                item.classList.add('active');
            }
        );
        }
    );

    let index = 0;
    function slide(dir) {
      const slider = document.getElementById('slider');
      const cardWidth = document.querySelector('.product-card').offsetWidth;
      index += dir;
      const maxIndex = slider.children.length - 4; 
      if (index < 0) index = 0;
      if (index > maxIndex) index = maxIndex;
      slider.style.transform = `translateX(${-index * cardWidth}px)`;
    }

  
 
