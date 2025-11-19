
(function () {
    'use strict';


    function SliderProto(container, options) {
        this.container = container;
        this.track = container.querySelector('.slider-track');
        this.slides = Array.from(this.track.children);
        this.controlsContainer = container.querySelector('.slider-controls');
        this.indicatorsContainer = container.querySelector('.slider-indicators');
        this.pauseBtn = container.querySelector('.pause-btn');

        this.current = 0;
        this.options = Object.assign({
            interval: 3000,
            showIndicators: true,
            showControls: true
        }, options || {});

        this._timer = null;
        this._isPlaying = false;

        this.init();
    }


    SliderProto.prototype.init = function () {
        if (this.options.showControls) this._createControls();
        if (this.options.showIndicators) this._createIndicators();
        this.update();

        this._bindEvents();
        this.start();

        var self = this;
        window.addEventListener('resize', function () { self.update(); });
    };

    SliderProto.prototype._createControls = function () {

        if (!this.controlsContainer) return;
        this.prevBtn = document.createElement('button');
        this.nextBtn = document.createElement('button');
        this.prevBtn.className = 'slider-btn prev-btn';
        this.nextBtn.className = 'slider-btn next-btn';
        this.prevBtn.textContent = '←';
        this.nextBtn.textContent = '→';
        this.controlsContainer.appendChild(this.prevBtn);
        this.controlsContainer.appendChild(this.nextBtn);
    };

    SliderProto.prototype._createIndicators = function () {
        if (!this.indicatorsContainer) return;
        this.indicatorsContainer.innerHTML = '';
        var self = this;
        this.slides.forEach(function (_, i) {
            var dot = document.createElement('span');
            dot.addEventListener('click', function () { self.go(i); });
            self.indicatorsContainer.appendChild(dot);
        });
    };

    SliderProto.prototype.update = function () {
        var w = this.slides[0].offsetWidth;
        this.track.style.transform = 'translateX(-' + (this.current * w) + 'px)';
        var dots = this.indicatorsContainer ? Array.from(this.indicatorsContainer.children) : [];
        dots.forEach(function (d) { d.classList.remove('active'); });
        if (dots[this.current]) dots[this.current].classList.add('active');
    };

    SliderProto.prototype.next = function () {
        this.current = (this.current + 1) % this.slides.length;
        this.update();
    };

    SliderProto.prototype.prev = function () {
        this.current = (this.current - 1 + this.slides.length) % this.slides.length;
        this.update();
    };

    SliderProto.prototype.go = function (index) {
        if (index < 0 || index >= this.slides.length) return;
        this.current = index;
        this.update();
    };

    SliderProto.prototype.start = function () {
        var self = this;
        this.stop();
        this._timer = setInterval(function () { self.next(); }, this.options.interval);
        this._isPlaying = true;
        if (this.pauseBtn) this.pauseBtn.textContent = 'Пауза';
    };

    SliderProto.prototype.stop = function () {
        if (this._timer) clearInterval(this._timer);
        this._timer = null;
        this._isPlaying = false;
        if (this.pauseBtn) this.pauseBtn.textContent = 'Старт';
    };

    SliderProto.prototype.toggle = function () {
        this._isPlaying ? this.stop() : this.start();
    };

    SliderProto.prototype._bindEvents = function () {
        var self = this;


        if (this.prevBtn) this.prevBtn.addEventListener('click', function () { self.prev(); });
        if (this.nextBtn) this.nextBtn.addEventListener('click', function () { self.next(); });

        if (this.pauseBtn) this.pauseBtn.addEventListener('click', function () { self.toggle(); });


        document.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') self.next();
            if (e.key === 'ArrowLeft') self.prev();
        });


        this.container.addEventListener('mouseenter', function () { self.stop(); });
        this.container.addEventListener('mouseleave', function () { self.start(); });
    };


    function DraggableSlider(container, options) {

        SliderProto.call(this, container, options);

        this._dragging = false;
        this._startX = 0;
        this._threshold = 50;

        this._bindDrag();
    }


    DraggableSlider.prototype = Object.create(SliderProto.prototype);
    DraggableSlider.prototype.constructor = DraggableSlider;

    DraggableSlider.prototype._bindDrag = function () {
        var self = this;
        var track = this.track;

        var start = function (e) {
            self._dragging = true;
            self.container.classList.add('dragging');
            self._startX = e.touches ? e.touches[0].clientX : e.clientX;
        };

        var move = function (e) {
            if (!self._dragging) return;
            var x = e.touches ? e.touches[0].clientX : e.clientX;
            var diff = self._startX - x;
            if (diff > self._threshold) {
                self.next();
                self._dragging = false;
            } else if (diff < -self._threshold) {
                self.prev();
                self._dragging = false;
            }
        };

        var end = function () {
            self._dragging = false;
            self.container.classList.remove('dragging');
        };

        // mouse
        this.container.addEventListener('mousedown', start);
        this.container.addEventListener('mousemove', move);
        document.addEventListener('mouseup', end);

        // touch
        this.container.addEventListener('touchstart', start, {passive:true});
        this.container.addEventListener('touchmove', move, {passive:true});
        this.container.addEventListener('touchend', end);
    };


    document.addEventListener('DOMContentLoaded', function () {
        var protoContainer = document.getElementById('slider-proto');
        if (!protoContainer) return;


        new DraggableSlider(protoContainer, {
            interval: 2800,
            showIndicators: true,
            showControls: true
        });
    });

})();
