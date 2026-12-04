const Scale = {
  MIN: 25,
  MAX: 100,
  STEP: 25,
  DEFAULT: 100,

  _value: 100,
  _preview: null,
  _valueControl: null,

  init() {
    this._preview = document.querySelector('.img-upload__preview img');
    this._valueControl = document.querySelector('.scale__control--value');
    this._smallerBtn = document.querySelector('.scale__control--smaller');
    this._biggerBtn = document.querySelector('.scale__control--bigger');

    this._smallerBtn.addEventListener('click', () => this.change(-this.STEP));
    this._biggerBtn.addEventListener('click', () => this.change(this.STEP));

    this.reset();
  },

  change(delta) {
    const newValue = this._value + delta;
    if (newValue >= this.MIN && newValue <= this.MAX) {
      this._value = newValue;
      this._apply();
    }
  },

  _apply() {
    this._valueControl.value = `${this._value}%`;
    this._preview.style.transform = `scale(${this._value / 100})`;
  },

  reset() {
    this._value = this.DEFAULT;
    this._apply();
  },

  getValue() {
    return this._value;
  }
};

export {Scale};
