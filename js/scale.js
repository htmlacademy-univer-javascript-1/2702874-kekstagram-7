const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;
const SCALE_DEFAULT = 100;

const Scale = {
  value: SCALE_DEFAULT,
  previewElement: null,
  valueControlElement: null,
  smallerButtonElement: null,
  biggerButtonElement: null,

  init() {
    this.previewElement = document.querySelector('.img-upload__preview img');
    this.valueControlElement = document.querySelector('.scale__control--value');
    this.smallerButtonElement = document.querySelector('.scale__control--smaller');
    this.biggerButtonElement = document.querySelector('.scale__control--bigger');

    this.smallerButtonElement.addEventListener('click', () => this.change(-SCALE_STEP));
    this.biggerButtonElement.addEventListener('click', () => this.change(SCALE_STEP));

    this.reset();
  },

  change(delta) {
    const newValue = this.value + delta;
    if (newValue >= SCALE_MIN && newValue <= SCALE_MAX) {
      this.value = newValue;
      this.apply();
    }
  },

  apply() {
    this.valueControlElement.value = `${this.value}%`;
    this.previewElement.style.transform = `scale(${this.value / 100})`;
  },

  reset() {
    this.value = SCALE_DEFAULT;
    this.apply();
  }
};

export {Scale};
