$(function () {
  $('.accordion-header').click(function() {
    $(this).next().slideToggle();
    $(this).toggleClass('active');
  });


  // ドロワーメニュー
    $("#searchMenuBtn").on("click",function(){
        $("html").css("overflow","hidden");
        $("body").css("overflow","hidden");
        $("#searchMenu").addClass("is-visible");
    });
    $(".close01,.mdl-layout__obfuscator,#searchMenu ul li a").on("click",function(){
        $("html").css("overflow","visible");
        $("body").css("overflow","visible");
        $("#searchMenu").removeClass("is-visible");
    }); 

    // すべてのスクロールアニメーション対象を監視
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
      }
  });
}, {
  threshold: 0.15,  // 15%見えた時点で発火
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-in, .stagger-item')
  .forEach(el => observer.observe(el));

});

$(function() {
  let current = 0;
  const slides = $(".slider li");
  const total = slides.length;

  slides.eq(current).addClass("active");

  setInterval(function() {
    slides.eq(current).removeClass("active");

    current = (current + 1) % total;

    slides.eq(current).addClass("active");
  }, 5000); // 切り替え間隔（6秒）
});