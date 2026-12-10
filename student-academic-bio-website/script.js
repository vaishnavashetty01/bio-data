$(document).ready(function() {
    // Smooth scrolling for anchor links
    $('a[href*="#"]').not('.nav-link').click(function(e) {
        var target = $(this).attr('href');
        if (target.length > 1) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(target).offset().top
            }, 800);
        }
    });

    // Form submission with validation
    $('#contactForm').submit(function(e) {
        e.preventDefault();

        var name = $('#name').val();
        var email = $('#email').val();
        var subject = $('#subject').val();
        var message = $('#message').val();
        var $status = $('#formStatus');
        var $button = $(this).find('.submit-btn');
        var $text = $button.find('.btn-text');
        var $loading = $button.find('.loading');

        // Simple validation
        if (name.trim() === '' || email.trim() === '' || subject.trim() === '' || message.trim() === '') {
            $status.removeClass('success').addClass('error').text('Please fill in all required fields.');
            showError('Please fill in all required fields.');
            return;
        }

        if (!isValidEmail(email)) {
            $status.removeClass('success').addClass('error').text('Please enter a valid email address.');
            showError('Please enter a valid email address.');
            return;
        }

        $status.removeClass('error').addClass('success').text('Your message is ready. This static demo has not sent it to a server.');
        $text.hide();
        $loading.css('display', 'inline');
        $button.prop('disabled', true);

        setTimeout(function() {
            $text.text('Message Ready').show();
            $loading.hide();
            $button.prop('disabled', false);
            $('#contactForm')[0].reset();
        }, 1200);
    });

    // Email validation
    function isValidEmail(email) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Show error message
    function showError(message) {
        $('#name, #email, #subject, #message').each(function() {
            if (!$(this).val().trim()) {
                $(this).attr('aria-invalid', 'true');
            } else {
                $(this).removeAttr('aria-invalid');
            }
        });
    }

    // Animate elements on scroll
    function animateOnScroll() {
        $('.section-title, .about-content, .achievements-grid, .bio-content, .resume-content').each(function() {
            var elementTop = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();

            if (elementTop < windowBottom - 50) {
                $(this).css('opacity', '1');
                $(this).css('transform', 'translateY(0)');
            }
        });
    }

    // Set initial opacity and transform for animation
    $('.section-title, .about-content, .achievements-grid, .bio-content, .resume-content').each(function() {
        $(this).css('opacity', '0');
        $(this).css('transform', 'translateY(50px)');
        $(this).css('transition', 'all 0.6s ease');
    });

    // Scroll event for animations
    $(window).scroll(function() {
        animateOnScroll();
    });

    // Initial animation check
    animateOnScroll();

    // Button hover effects
    $('.btn-primary, .btn-secondary').hover(
        function() {
            $(this).css('transform', 'translateY(-3px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );

    // Social links hover effects
    $('.social-link').hover(
        function() {
            $(this).css('transform', 'translateY(-3px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );

    // Achievement cards hover
    $('.achievement-card').hover(
        function() {
            $(this).css('transform', 'translateY(-10px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );
});

// Preload page data (for local storage simulation)
var studentData = {
    name: 'Vaishnava Shetty',
    email: 'vaishnavashetty01@gmail.com',
    phone: '8431621711',
    gpa: '7.5',
    degree: 'Engineering',
    university: 'Canara Engineering College',
    careerObjective: 'AI Engineer'
};

// Save data to localStorage (if available) or session storage
if (typeof(Storage) !== 'undefined') {
    localStorage.setItem('studentData', JSON.stringify(studentData));
}

console.log('Vaishnava Shetty academic profile loaded successfully!');