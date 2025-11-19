
class Slider {
    constructor(container, options = {}) {
        this.container = container;
        this.track = container.querySelector('.slider-track');
        this.slides = Array.from(this.track.children);
        this.controlsContainer = container.querySelector('.slider-controls');
        this.indicatorsContainer = container.querySelector('.slider-indicators');
        this.pauseBtn = container.querySelector('.pause-btn');

        this.options = Object.assign({
            interval: 3000,
            showIndicators: true,
            showControls: true,
            pauseOnHover: true
        }, options);

        this.current = 0;
        this._timer = null;
        this._isPlaying = false;

        this._setup();
    }

    _setup() {
        if (this.options.showControls) this._createControls();
        if (this.options.showIndicators) this._createIndicators();
        this._update();

        this._bindEvents();
        this.start();

        window.addEventListener('resize', () => this._update());
    }

    _createControls() {
        this.prevBtn = document.createElement('button');
        this.nextBtn = document.createElement('button');
        this.prevBtn.className = 'slider-btn prev-btn';
        this.nextBtn.className = 'slider-btn next-btn';
        this.prevBtn.textContent = '←';
        this.nextBtn.textContent = '→';
        this.controlsContainer.append(this.prevBtn, this.nextBtn);
    }

    _createIndicators() {
        this.indicatorsContainer.innerHTML = '';
        this.slides.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.addEventListener('click', () => this.go(i));
            this.indicatorsContainer.appendChild(dot);
        });
    }

    _update() {
        const width = this.slides[0].offsetWidth;
        this.track.style.transform = `translateX(-${this.current * width}px)`;

        const dots = Array.from(this.indicatorsContainer.children || []);
        dots.forEach(d => d.classList.remove('active'));
        if (dots[this.current]) dots[this.current].classList.add('active');
    }

    next() {
        this.current = (this.current + 1) % this.slides.length;
        this._update();
    }

    prev() {
        this.current = (this.current - 1 + this.slides.length) % this.slides.length;
        this._update();
    }

    go(index) {
        if (index < 0 || index >= this.slides.length) return;
        this.current = index;
        this._update();
    }

    start() {
        this.stop();
        this._timer = setInterval(() => this.next(), this.options.interval);
        this._isPlaying = true;
        if(this.pauseBtn) this.pauseBtn.textContent = 'Пауза';
    }

    stop() {
        if (this._timer) clearInterval(this._timer);
        this._timer = null;
        this._isPlaying = false;
        if(this.pauseBtn) this.pauseBtn.textContent = 'Старт';
    }

    toggle() {
        this._isPlaying ? this.stop() : this.start();
    }

    _bindEvents() {
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());
        if (this.pauseBtn) this.pauseBtn.addEventListener('click', () => this.toggle());


        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') this.next();
            if (e.key === 'ArrowLeft') this.prev();
        });


        if (this.options.pauseOnHover) {
            this.container.addEventListener('mouseenter', () => this.stop());
            this.container.addEventListener('mouseleave', () => this.start());
        }


        this._bindDrag();
    }

    _bindDrag() {
        let startX = 0;
        let dragging = false;
        const threshold = 45;

        const start = (e) => {
            dragging = true;
            this.container.classList.add('dragging');
            startX = e.touches ? e.touches[0].clientX : e.clientX;
        };

        const move = (e) => {
            if (!dragging) return;
            const x = e.touches ? e.touches[0].clientX : e.clientX;
            const diff = startX - x;
            if (diff > threshold) { this.next(); dragging = false; }
            else if (diff < -threshold) { this.prev(); dragging = false; }
        };

        const end = () => {
            dragging = false;
            this.container.classList.remove('dragging');
        };

        this.container.addEventListener('mousedown', start);
        this.container.addEventListener('mousemove', move);
        document.addEventListener('mouseup', end);

        this.container.addEventListener('touchstart', start, {passive:true});
        this.container.addEventListener('touchmove', move, {passive:true});
        this.container.addEventListener('touchend', end);
    }
}


document.addEventListener('DOMContentLoaded', function () {
    const classContainer = document.getElementById('slider-class');
    if (!classContainer) return;
    new Slider(classContainer, { interval: 3000, showIndicators: true, showControls: true, pauseOnHover: true });
});
