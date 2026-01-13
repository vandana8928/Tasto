 var main = document.body;
  var cursor = document.querySelector(".cursor");

  main.addEventListener('mousemove',function(event){
    gsap.to(cursor,{
      x:event.x,
      y:event.y,
      duration:0.2
    })
  });

  gsap.registerPlugin(ScrollTrigger);

 gsap.utils.toArray([".form-wrap", ".cta"]).forEach(el => {
  gsap.fromTo(el,
    { scale: 0.9, y: 20 },
    {
      scale: 1, y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        end: "top 40%",
        scrub: true,
        markers: false
      }
    }
  );
});
