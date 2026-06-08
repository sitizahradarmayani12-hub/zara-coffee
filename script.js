document.addEventListener("DOMContentLoaded", function(){

    // Efek hover menu navbar
    const menu = document.querySelectorAll("nav a");

    menu.forEach(link => {

        link.addEventListener("mouseover", function(){
            this.style.color = "#d4a373";
        });

        link.addEventListener("mouseout", function(){
            this.style.color = "white";
        });

    });

    // Efek muncul perlahan
    const card = document.querySelectorAll(".card, .menu-card, .galeri-card");

    card.forEach(item => {

        item.style.opacity = "0";
        item.style.transform = "translateY(30px)";

        setTimeout(() => {
            item.style.transition = "1s";
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }, 300);

    });

});