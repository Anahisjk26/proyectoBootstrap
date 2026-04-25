$(document).ready(function() {
    // Carga la barra de navegación en el div con id "navbar-placeholder"
    $("#navbar-placeholder").load("assets/js/components/navbar.html");

    // Carga la sección hero en el div con id "hero-placeholder"
    $("#hero-placeholder").load("assets/js/components/hero.html", function() {
        // Muestra el texto con un efecto de desvanecimiento de 1.5 segundos
        $("#hero-text").fadeIn(1500);
    });

    // Carga la sección del contador y ejecuta su animación una vez cargado
    $("#contador-placeholder").load("assets/js/components/contador.html", function() {
        //animacion del contador con jQuery [cite: 11]
        $('.counter').each(function() {
            $(this).prop('Counter', 0).animate({
                Counter: $(this).data('target')
            }, {
                duration: 90000,
                easing: 'swing',
                step: function(now) {
                    $(this).text(Math.ceil(now));
                }
            });
        }); 
    });
$(document).ready(function() {
    // Al pasar el mouse, hacemos que la card destaque un poco más
    $('.destination-card').hover(
        function() {
            $(this).find('.card-body').css('background-color', '#f8f9fa');
        },
        function() {
            $(this).find('.card-body').css('background-color', '#fff');
        }
    );
});
    // Carga el pie de página en el div con id "footer-placeholder"
    $("#footer-placeholder").load("assets/js/components/footer.html");
});