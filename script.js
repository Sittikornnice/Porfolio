document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Active navigation on scroll
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(li => {
        li.classList.remove('active');
        if (li.href.includes(current)) {
            li.classList.add('active');
        }
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.custom-navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

document.querySelectorAll('.copy-btn').forEach(button => {
    button.addEventListener('click', () => {
        const codeBlock = button.closest('.code-card').querySelector('code');
        navigator.clipboard.writeText(codeBlock.textContent.trim());
        
        const icon = button.querySelector('i');
        icon.className = 'fas fa-check';
        setTimeout(() => {
            icon.className = 'fas fa-copy';
        }, 2000);
    });
});

Prism.highlightAll();

function typeText() {
    const element = document.querySelector('.typing-text');
    const text = element.dataset.text;
    let index = 0;

    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }

    type();
}

// Run typing animation when page loads
document.addEventListener('DOMContentLoaded', typeText);

document.addEventListener('DOMContentLoaded', function() {
    const copyBtn = document.querySelector('.copy-btn[data-code="html-example"]');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            const codeBlock = this.closest('.code-card').querySelector('code');
            const temp = document.createElement('textarea');
            temp.value = codeBlock.textContent;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            
            const icon = this.querySelector('i');
            icon.className = 'fas fa-check';
            setTimeout(() => {
                icon.className = 'fas fa-copy';
            }, 2000);
        });
    }
});
