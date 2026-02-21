$("input[type=radio]").click(function () {
  if (this.previous) {
    this.checked = false;
  }
  this.previous = this.checked;
});
$(function () {
  $(".nav-background").click(function () {
    $("#toggle").click();
  });
});

var menu =
  '<div class=nav><div class=navmenu><div class=menu><div class=menu_logo><div class=nav-background></div><a href=/ ><img src=im/free.svg></a></div><div class=menu_liens><div class=liens_animation><a href=http://www.free.fr/freebox>Freebox</a></div><span>|</span><div class=liens_animation><a href=http://mobile.free.fr/ >Mobile</a></div><span>|</span><div class=liens_animation><a href=http://www.free.fr/boutiques>Boutiques</a></div><span>|</span><div class=liens_animation><a href=http://assistance.free.fr/ >Assistance</a></div></div><div class="liens_animation menu_espaceabo"><a href=http://subscribe.free.fr/login/ >Espace abonné</a></div></div></div></div>';

var footer =
  '<div class="footer"><div class="footer"><div class="footer-padding"><div class="footer-bloc1"><div class="free-center"><div class="footer-bloc1-texte"><strong>Trouver une boutique Free</strong><p>Dans nos boutiques, les conseillers sont &agrave; votre pour vous guider et vous pr&eacute;senter les offres Freebox et les offres mobiles Free qui vous correspondent.</p><a href="//www.free.fr/boutiques/nous-trouver">Trouver une boutique</a></div></div><div class="free-center liens"><div class="footer-bloc1-texte"><strong>Informations Légales</strong><p><a href="https://www.free.fr/freebox/informations/politique-de-confidentialite/" target="_blank">Politique de confidentialité des données</a><a href="https://www.free.fr/freebox/informations/informations-legales/" target="_blank" rel="noreferrer noopener">Informations légales</a><a href="javascript:Didomi.preferences.show()">Cookies</a><a href="https://subscribe.free.fr/abuse/" target="_blank">Signaler un contenu illicite</a></p></div></div><div class="suivez-nous"><div class="footer-bloc1-texte"><strong>Suivez-nous</strong><p>Pour vous tenir au courant des toutes dernières actualités, mises à jour, exclusivité, promos, tout sur Free.</p><a href="https://www.facebook.com/FreeFrance/" target="_blank"><img src="im/facebook.svg"></a><a href="https://twitter.com/free" target="_blank"><img src="im/twitter.svg"></a><a href="https://www.youtube.com/channel/UCzoLVwQrGOBlfzrma3FiJbg" target="_blank"><img src="im/player.svg"></a><a href="https://www.instagram.com/free.fr/?hl=fr" target="_blank"><img src="im/instagram.svg"></a></div><div></div></div></div></div></div></div>';

  function showZimbra(){
    $(".webmailClassique").fadeOut(500, function(){
      $('.webmailZimbra').fadeIn(500);
    });
};

  function showClassique(){
      $(".webmailZimbra").fadeOut(500, function(){
        $('.webmailClassique').fadeIn(500);
      });
  };

$(function () {
 $(".content").before(menu);
  $(".content").after(footer);

  $(".togglePassword").click(function () {
    var input = $($(this).attr("toggle"));
    input.attr("type", "text");
    $('.eye').removeClass("slash");
    setTimeout(function () {
      $('.eye').addClass("slash");
      input.attr("type", "password");
    }, 2000);
  });


});
