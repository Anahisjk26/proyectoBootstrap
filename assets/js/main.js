$(document).ready(function() {
    // Inicializar el carousel con opciones personalizadas
    const myCarousel = document.querySelector('#carouselTestimonios');
    const carousel = new bootstrap.Carousel(myCarousel, {
        interval: 4000, // Cambia cada 4 segundos
        wrap: true      // Ciclo infinito
    });

    // Ejemplo de uso de jQuery con el carousel
    $('#carouselTestimonios').on('slide.bs.carousel', function () {
        console.log("Cambiando de testimonio...");
    });
});
$(document).ready(function() {
    $('#footer-contact').on('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por tu consulta! Pronto nos contactaremos.');
        $(this).trigger("reset");
    });
});
$(document).ready(function() {
    $('.filter-btn').click(function() {
        const value = $(this).attr('data-filter');
        
        // Cambiar estilos de los botones
        $('.filter-btn').removeClass('btn-primary').addClass('btn-outline-primary');
        $(this).removeClass('btn-outline-primary').addClass('btn-primary');

        if(value == "all") {
            $('.destination-item').show('1000'); // Muestra todos 
        } else {
            $(".destination-item").not('[data-category="'+value+'"]').hide('3000'); // Oculta los que no coinciden 
            $('.destination-item').filter('[data-category="'+value+'"]').show('3000'); // Filtra y muestra los correctos 
        }
    });
});
$(document).ready(function() {
    // Seleccionamos las imágenes dentro de las cards de destinos para el efecto zoom
    $('.destination-card').mouseenter(function() {
        // Buscamos la imagen dentro de ESTA card y le ponemos la clase de zoom
        $(this).find('.img-zoom').addClass('zoom-active');
    });

    $('.destination-card').mouseleave(function() {
        // Quitamos la clase cuando el mouse sale
        $(this).find('.img-zoom').removeClass('zoom-active');
    });
});