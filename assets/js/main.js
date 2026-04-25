$(document).ready(function() {
    // Inicializar el carousel con opciones personalizadas
    const myCarousel = document.querySelector('#carouselTestimonios');
    
    // Solo inicializa el carrusel si el elemento existe en la página actual
    if (myCarousel) {
        const carousel = new bootstrap.Carousel(myCarousel, {
            interval: 4000, // Cambia cada 4 segundos
            wrap: true      // Ciclo infinito
        });

        // Ejemplo de uso de jQuery con el carousel
        $('#carouselTestimonios').on('slide.bs.carousel', function () {
            console.log("Cambiando de testimonio...");
        });
    }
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

$(document).ready(function() {
    // Sistema de calificación por estrellas
    $(document).on('click', '.star', function() {
        let $estrellas = $(this).parent().find('.star');
        let indexClickeado = $estrellas.index(this);

        $estrellas.each(function(i) {
            if (i <= indexClickeado) {
                $(this).removeClass('bi-star').addClass('bi-star-fill');
            } else {
                $(this).removeClass('bi-star-fill').addClass('bi-star');
            }
        });
    });
});
$(document).ready(function() {
    const form = $('#contactForm');

    // 1. Validación en tiempo real (Requisito 25: .on('input').val())
    $('#nombre, #email, #mensaje').on('input', function() {
        if (this.checkValidity()) {
            $(this).removeClass('is-invalid').addClass('is-valid');
        } else {
            $(this).removeClass('is-valid').addClass('is-invalid');
        }
    });

    // 2. Manejo del Envío
    form.on('submit', function(e) {
        e.preventDefault();
        
        if (this.checkValidity()) {
            // Mostrar Spinner y deshabilitar botón (Requisito 26)
            $('#spinner').removeClass('d-none');
            $('#btnText').text('Enviando...');
            $('#btnEnviar').prop('disabled', true);

            // Simulamos una petición asíncrona
            setTimeout(function() {
                // Ocultar Spinner
                $('#spinner').addClass('d-none');
                $('#btnText').text('Enviar Mensaje');
                $('#btnEnviar').prop('disabled', false);

                // Mostrar Modal de Confirmación (Requisito 27)
                const myModal = new bootstrap.Modal($('#confirmModal'));
                myModal.show();

                // Resetear formulario
                form.trigger('reset');
                form.find('.is-valid').removeClass('is-valid');
            }, 2000);
        } else {
            form.addClass('was-validated');
        }
    });
});
$(document).ready(function() {
    // 1. Inicializar Tooltips (Requisito 32)
    // En Bootstrap 5 los tooltips DEBEN inicializarse manualmente con JS
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // 2. Hover Dinámico con jQuery (Requisito 31)
    $('.row-hover').on('mouseenter', function() {
        $(this).addClass('row-highlight');
    }).on('mouseleave', function() {
        $(this).removeClass('row-highlight');
    });
});

$(document).ready(function() {
    // Animaciones al hacer scroll (Blog y otras páginas)
    function checkScroll() {
        $('.animate-on-scroll').each(function() {
            var elementTop = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();
            
            if (elementTop < windowBottom - 50) {
                $(this).addClass('scrolled');
            }
        });
    }
    
    $(window).on('scroll', checkScroll);
    checkScroll(); // Se ejecuta una vez al cargar por los elementos que ya están visibles arriba
});

$(document).ready(function() {
    // --- LÓGICA DEL MÓDULO EDUCATIVO DE PHISHING ---
    let cluesFound = 0;
    const totalClues = 3;

    // Interacción del usuario al identificar errores
    $(document).on('click', '.phishing-clue', function(e) {
        e.preventDefault();
        
        if (!$(this).hasClass('found')) {
            $(this).addClass('found'); // Marca la señal en verde gracias al CSS
            cluesFound++;
            
            // Obtiene la explicación y crea un mensaje de alerta (Feedback visual)
            const feedbackText = $(this).attr('data-feedback');
            const alertHtml = `
                <div class="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
                    <i class="bi bi-check-circle-fill me-2"></i><strong>¡Excelente hallazgo!</strong> ${feedbackText}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            $('#phishing-feedback').prepend(alertHtml);
            
            // Actualiza el contador
            $('#phishing-score').text(`Señales encontradas: ${cluesFound}/${totalClues}`);

            // Feedback final al completar
            if (cluesFound === totalClues) {
                $('#phishing-feedback').append(`
                    <div class="alert alert-info mt-3 text-center shadow-sm border-info">
                        <i class="bi bi-shield-check display-4 d-block mb-2 text-info"></i>
                        <strong>¡Felicidades Detective!</strong> Has identificado todas las señales de fraude. Estás listo para navegar seguro.
                    </div>
                `);
            }
        }
    });

    // Resetear el simulador al cerrar el modal para poder jugar de nuevo
    $(document).on('hidden.bs.modal', '#phishingModal', function () {
        cluesFound = 0;
        $('.phishing-clue').removeClass('found');
        $('#phishing-feedback').empty();
        $('#phishing-score').text(`Señales encontradas: 0/3`);
    });
});