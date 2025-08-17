$(document).ready(function(){
   
  $(" .section-6 .slider").owlCarousel({
    items:1,
    margin:30,
    loop:true,
    responsiveClass:true,
    responsive : {
      0 : {
          items:1,
          dots:true,
          nav:false,

      },
      
      900 : {
          items:2,
          dots:true,
          nav:false,

      },
      1200 : {
          items:1,
          dots:true,
          nav:false,

      },

    }
    
  });

    $(".section-7 .slider").owlCarousel({
        items:1,
        loop:true,
        margin:20,
        responsive : {
            0 : {
                items:1,
                dots:true,
                nav:false,

            },
            768 : {
                items:2,
                dots:true,
                nav:false,

            },
            900 : {
                items:1,
                dots:true,
                nav:false,

            },
            1200 : {
                items:3,
                dots:true,
                nav:true,

            },

        }
    });

    $(".section-9 .slider").owlCarousel({
        items:1,
        margin: 30,
        loop:true,
        responsive : {
            0 : {
                items:1,
                dots:true,
                nav:false,

            },
            900 : {
                items:2,
                dots:true,
                nav:false,

            },
            1200 : {
                items:2,
                dots:false,
                nav:true,

            },

        }
    });

    $(".section-10 .slider").owlCarousel({
      items:1,
      margin: 30,
      loop:true,
      responsive : {
        0 : {
          items:1,
          dots:true,
          nav:false,

        },
        768 : {
          items:2,
          dots:true,
          nav:false,

        },
        900 : {
          items:2,
          dots:true,
          nav:false,

        },
        1200 : {
          items:3,
          dots:false,
          nav:true,

        },

      }
    });

     $(".section-15 .slider").owlCarousel({
      items:1,
      margin: 30,
      loop:true,
      responsive : {
        0 : {
          items:1,
          dots:true,
          nav:false,

        },
        768 : {
          items:2,
          dots:true,
          nav:false,

        },
        900 : {
          items:2,
          dots:true,
          nav:false,

        },
        1200 : {
          items:3,
          dots:false,
          nav:true,

        },

      }
    });

    $(".section-10 .slider .owl-nav").removeClass("disabled");
    $(".section-10 .slider .owl-dots").removeClass("disabled");



    $(".header-section-mobile .mobile-header .header-right .bars").click(function(){
        $(".header-section-mobile .mobile-header .header-right .bars").toggleClass("active");
        $(".header-section-mobile").toggleClass("active");
        $(".overlay").toggleClass("active");

      });

      
    $(".overlay").click(function(){
        $(".header-section-mobile .mobile-header .header-right .bars").toggleClass("active");
        $(".header-section-mobile").toggleClass("active");
        $(".overlay").toggleClass("active");

      });


    // gsap.to('.hero-section .bg img',{
    //     scale:1.1,
    //     duration:15,
    //     repeat:-1,
    //     yoyo:true,
    
    // })

    // var tl = gsap.timeline()
    // var tlm = gsap.timeline()

    // tl.from('.header-section-pc .left-header .logo img ',{
    //     y:-100,
    //     duration:.5,
    //     delay:.5,
    //     opacity:0,
    // })

    // tl.from('.header-section-pc .header-rihgt .menu li  ',{
    //     y:-100,
    //     duration:.5,
    //     opacity:0,
    //     stagger:.3,
    // })

 


    // gsap.from('.hero-content h1',{
    //     x:500,
    //     duration:1,
    //     delay:2,
    //     opacity:0,
    // })

    // gsap.from('.hero-content p',{
    //     x:-300,
    //     duration:1,
    //     delay:2.3,
    //     opacity:0,
    // })

    // gsap.from('.hero-content .hero-btn',{
    //     x:300,
    //     duration:1,
    //     delay:2.4,
    //     opacity:0,
    // })


    // gsap.from('.section-1 .image ',{
    //     x:-300,
    //     duration:1,
    //     opacity:0,
    //     scrollTrigger:{
    //         trigger:'.section-1 .image',
    //         scroller:'body',
    //         start:'top 70%',
    //         end:'top 50%',  
    //     //  markers:true,
    //         scrub:2,
    //     }
    // })
    // gsap.from('.section-2 .content',{
    //     y:300,
    //     duration:1,
    //     opacity:0,
    //     scrollTrigger:{
    //         trigger:'.section-2 ',
    //         scroller:'body',
    //         start:'top 60%',
    //         end:'top 40%',
    //         // markers:true,
    //         scrub:2,
    //     }
    // })


    



  });







    //Get elements from the DOM
    const counters = document.getElementById('memberCounter');
    const container = document.querySelector(".counters");
    //Variable that tracks if the counters have been activated
    let activated = false;
    //Add scroll event to the page
    window.addEventListener("scroll", () =>{
        /*If the page is scrolled to the containers element and the counters are not activated*/
        if(pageYOffset > container.offsetTop - container.offsetHeight - 500
        && activated === false){
        animateCounter("memberCounter", 100, 3361, 100, 50);  // +100 per step
            animateCounter("clientCount", 0, 99, 5, 30);          // +1 per step
            animateCounter("ugxCoun", 0, 2, 1, 500);              // +1 per step (slower)
            
        } else if (pageYOffset < container.offsetTop - container.offsetHeight - 500 ||   pageYOffset === 0 && activated === true) {

            // select all counters
            counters.forEach(counter => {
                //set countertext back to zero
                counter.innerText = 0;
            });
            //set activated to false
            activated = false;
        }
    });
    function animateCounter(id, start, end, increment, speed, format=true) {
        let obj = document.getElementById(id);
        let current = start;

        function update() {
            if (current < end) {
                current += increment;
                if (current > end) current = end; // prevent overshoot
                obj.innerText = format 
                    ? current.toLocaleString("en-US") // 1,200 format
                    : current;
                setTimeout(update, speed);
            }
        }

        // Set initial value
        obj.innerText = format 
            ? current.toLocaleString("en-US") 
            : current;

        update();
    }









const body = document.body;
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll= window.pageYOffset

  if (currentScroll <= 0) {
    body.classList.remove('scroll-up')
  }

  if (currentScroll > lastScroll && !body.classList.contains('scroll-down')) {
    body.classList.remove('scroll-up')
    body.classList.add('scroll-down')
  }

    if (currentScroll < lastScroll && body.classList.contains('scroll-down')) {
    body.classList.remove('scroll-down')
    body.classList.add('scroll-up')
  }


  lastScroll = currentScroll;
});


