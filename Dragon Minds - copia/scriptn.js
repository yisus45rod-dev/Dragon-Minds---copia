document.addEventListener("DOMContentLoaded", function(){

    const sliders = document.querySelectorAll(".slider");

    sliders.forEach(function(slider){

        const wrapper = slider.querySelector(".slider-wrapper");
        const slides = slider.querySelectorAll(".slide");

        let index = 0;

        setInterval(function(){

            index++;

            if(index >= slides.length){
                index = 0;
            }

            wrapper.style.transform = "translateX(-" + (index * 100) + "%)";

        }, 3000);

    });

});