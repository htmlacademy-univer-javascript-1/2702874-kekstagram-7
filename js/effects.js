const EFFECTS = {
  none: {
    filter: '',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    format: (value) => value
  },
  chrome: {
    filter: (value) => `grayscale(${value})`,
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    format: (value) => Number(value.toFixed(1))
  },
  sepia: {
    filter: (value) => `sepia(${value})`,
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    format: (value) => Number(value.toFixed(1))
  },
  marvin: {
    filter: (value) => `invert(${value}%)`,
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    format: (value) => Math.round(value)
  },
  phobos: {
    filter: (value) => `blur(${value}px)`,
    min: 0,
    max: 3,
    step: 0.1,
    start: 3,
    format: (value) => Number(value.toFixed(1))
  },
  heat: {
    filter: (value) => `brightness(${value})`,
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
    format: (value) => Number(value.toFixed(1))
  }
};

const Effects = {
  currentEffect: 'none',
  slider: null,
  previewElement: null,
  levelValueElement: null,
  effectLevelContainerElement: null,
  sliderElement: null,

  init() {
    this.previewElement = document.querySelector('.img-upload__preview img');
    this.levelValueElement = document.querySelector('.effect-level__value');
    this.effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
    this.sliderElement = document.querySelector('.effect-level__slider');

    this.initSlider();
    this.bindEvents();
    this.reset();
  },

  initSlider() {
    this.slider = noUiSlider.create(this.sliderElement, {
      range: { min: 0, max: 100 },
      start: 100,
      step: 1,
      connect: 'lower'
    });

    this.slider.on('update', () => {
      const value = parseFloat(this.slider.get());
      const effect = EFFECTS[this.currentEffect];
      const formattedValue = effect.format(value);

      this.levelValueElement.value = formattedValue;
      this.applyEffect(formattedValue);
    });
  },

  bindEvents() {
    const effectRadioElements = document.querySelectorAll('.effects__radio');
    effectRadioElements.forEach((radioElement) => {
      radioElement.addEventListener('change', (evt) => {
        this.currentEffect = evt.target.value;
        this.updateSlider();
      });
    });
  },

  updateSlider() {
    const effect = EFFECTS[this.currentEffect];

    if (this.currentEffect === 'none') {
      this.effectLevelContainerElement.classList.add('hidden');
      this.previewElement.style.filter = '';
      return;
    }

    this.effectLevelContainerElement.classList.remove('hidden');

    this.slider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.start,
      step: effect.step
    });
  },

  applyEffect(value) {
    const effect = EFFECTS[this.currentEffect];

    if (this.currentEffect === 'none') {
      this.previewElement.style.filter = '';
      return;
    }

    this.previewElement.style.filter = effect.filter(value);
  },

  reset() {
    this.currentEffect = 'none';
    document.querySelector('#effect-none').checked = true;
    this.updateSlider();
  }
};

export {Effects};
