// var tl1 = gsap.timeline();

const tl1 = gsap.timeline({
    scrollTrigger: {
        trigger: "#panel1",
        start: "top top",
        end: "+=1000px",
        scrub: true
    }
});

tl1.from("#text1", {
    y: '50px',
    opacity: 0,
    // scrollTrigger: {
    //     trigger: "#text1",
    //     scroll: "body",
    //     start: "top 70%",
    //     end: "top 30%",
    //     scrub: true
    // }
})

tl1.from("#text2 .text", {
    y: '-50px',
    opacity: 0,
    stagger: 0.8
    // scrollTrigger: {
    //     trigger: "#text1",
    //     scroll: "body",
    //     start: "top 70%",
    //     end: "top 30%",
    //     scrub: true
    // },
})

tl1.from("#img1", {
    x: '1000px',
    y: '500px',
    opacity: 0,
    // rotationZ: 180
})

tl1.from("#img2", {
    x: '1000px',
    y: '500px',
    opacity: 0
})

tl1.from("#img3", {
    x: '1000px',
    y: '500px',
    opacity: 0
})

tl1.from("#img4", {
    x: '1000px',
    y: '500px',
    opacity: 0
})

tl1.from("#img5", {
    x: '1000px',
    y: '500px',
    opacity: 0
})

const tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#panel2",
        start: "top top",
        end: "+=1000px",
        scrub: true
    }
});

tl2.from("#text3", {
    y: '-560px',
    pin: true
})

tl2.to("#features", {
    gap: '60px',
    border: 'none'
})

tl2.to(".feature:first-child", {
    borderRadius: '20px'
})

tl2.to(".feature:first-child", {
    y: '500px',
    scale: 0.7,
    rotationY: '720deg',
    opacity: 0
})

const tl3 = gsap.timeline({
    scrollTrigger: {
        trigger: "#panel3",
        start: "top top",
        end: "+=1000px",
        scrub: true
    }
});

tl3.to("#line", {
    scaleY: 20
})

tl3.from(".f1", {
    opacity: 0,
    stagger: 1
})

tl3.to("#tick1", {
    x: '400px',
    opacity: 0
})

tl3.to("#line", {
    scaleY: 40
})


tl3.from(".f2", {
    opacity: 0,
    stagger: 1
})

tl3.to("#tick2", {
    x: '400px',
    opacity: 0
})

tl3.to("#line", {
    scaleY: 60
})


tl3.from(".f3", {
    opacity: 0,
    stagger: 1
})

tl3.to("#tick3", {
    x: '400px',
    opacity: 0
})


tl3.to("#line", {
    scaleY: 80
})


tl3.from(".f4", {
    opacity: 0,
    stagger: 1
})

tl3.to("#leaf", {
    opacity: 1
})

document.addEventListener("DOMContentLoaded", function () {
      const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: true,
        autoplay: true,
        
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        
        pagination: {
            el: '.swiper-pagination',
            dynamicBullets: true,
        }
      });
    });
const lenis = new Lenis({
  duration: 1.2,     // lerp smoothing duration in seconds (adjust for smoothness)
  easing: (t) => t,  // easing function for scroll animation
  smooth: true,      // enable smooth scrolling
  direction: 'vertical', // 'vertical' or 'horizontal'
  gestureDirection: 'vertical', // scrolling gesture direction
  infinite: false    // looping scroll
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);