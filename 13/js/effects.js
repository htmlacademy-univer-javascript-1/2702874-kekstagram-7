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
    format: (value) => value.toFixed(1)
  },
  sepia: {
    filter: (value) => `sepia(${value})`,
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    format: (value) => value.toFixed(1)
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
    format: (value) => value.toFixed(1)
  },
  heat: {
    filter: (value) => `brightness(${value})`,
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
    format: (value) => value.toFixed(1)
  }
};

const Effects = {
  _currentEffect: 'none',
  _slider: null,
  _preview: null,
  _levelValue: null,
  _effectLevelContainer: null,

  init() {
    this._preview = document.querySelector('.img-upload__preview img');
    this._levelValue = document.querySelector('.effect-level__value');
    this._effectLevelContainer = document.querySelector('.img-upload__effect-level');
    this._sliderElement = document.querySelector('.effect-level__slider');

    this._initSlider();
    this._bindEvents();
    this.reset();
  },

  _initSlider() {
    this._slider = noUiSlider.create(this._sliderElement, {
      range: { min: 0, max: 100 },
      start: 100,
      step: 1,
      connect: 'lower'
    });

    this._slider.on('update', () => {
      const value = parseFloat(this._slider.get());
      const effect = EFFECTS[this._currentEffect];
      const formattedValue = effect.format(value);

      this._levelValue.value = formattedValue;
      this._applyEffect(formattedValue);
    });
  },

  _bindEvents() {
    const effectRadios = document.querySelectorAll('.effects__radio');
    effectRadios.forEach((radio) => {
      radio.addEventListener('change', (evt) => {
        this._currentEffect = evt.target.value;
        this._updateSlider();
      });
    });
  },

  _updateSlider() {
    const effect = EFFECTS[this._currentEffect];

    if (this._currentEffect === 'none') {
      this._effectLevelContainer.classList.add('hidden');
      this._preview.style.filter = '';
      return;
    }

    this._effectLevelContainer.classList.remove('hidden');

    this._slider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.start,
      step: effect.step
    });
  },

  _applyEffect(value) {
    const effect = EFFECTS[this._currentEffect];

    if (this._currentEffect === 'none') {
      this._preview.style.filter = '';
      return;
    }

    this._preview.style.filter = effect.filter(value);
  },

  reset() {
    this._currentEffect = 'none';
    document.querySelector('#effect-none').checked = true;
    this._updateSlider();
  }
};

export {Effects};
