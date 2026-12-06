import {Scale} from './scale.js';
import {Effects} from './effects.js';
import {sendData} from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('.img-upload__cancel');
const hashtagInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const submitButton = document.querySelector('.img-upload__submit');
const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[A-Za-zА-Яа-яЁё0-9]{1,19}$/;

const isHashtagsValid = (value) => {
  const hashtags = value
    .trim()
    .split(/\s+/)
    .filter((tag) => tag.length > 0);

  if (hashtags.length === 0) {
    return true;
  }

  if (hashtags.length > MAX_HASHTAGS) {
    return false;
  }

  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return false;
    }
  }

  const lowercased = hashtags.map((tag) => tag.toLowerCase());
  const unique = new Set(lowercased);
  if (unique.size !== hashtags.length) {
    return false;
  }

  return true;
};

const getHashtagsErrorMessage = (value) => {
  const hashtags = value
    .trim()
    .split(/\s+/)
    .filter((tag) => tag.length > 0);

  if (hashtags.length === 0) {
    return '';
  }

  if (hashtags.length > MAX_HASHTAGS) {
    return `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`;
  }

  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return 'Хэш-тег содержит недопустимые символы';
    }
  }

  const lowercased = hashtags.map((tag) => tag.toLowerCase());
  const unique = new Set(lowercased);
  if (unique.size !== hashtags.length) {
    return 'Хэш-теги повторяются';
  }

  return '';
};

const isDescriptionValid = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(
  hashtagInput,
  isHashtagsValid,
  getHashtagsErrorMessage,
  1,
  false
);

pristine.addValidator(
  descriptionInput,
  isDescriptionValid,
  `Длина комментария не может составлять больше ${MAX_DESCRIPTION_LENGTH} символов`,
  2,
  false
);

const isEscapeKey = (evt) => evt.key === 'Escape';

const isInputFocused = () => document.activeElement === hashtagInput || document.activeElement === descriptionInput;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !isInputFocused()) {
    evt.preventDefault();
    closeUploadForm();
  }
};

const resetForm = () => {
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  Scale.reset();
  Effects.reset();
  previewImage.src = 'img/upload-default-image.jpg';
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
};

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  resetForm();

  uploadCancel.removeEventListener('click', closeUploadForm);
  document.removeEventListener('keydown', onDocumentKeydown);
}

const onUploadInputChange = () => {
  if (uploadInput.files.length > 0) {
    const file = uploadInput.files[0];
    const fileURL = URL.createObjectURL(file);

    previewImage.src = fileURL;
    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${fileURL})`;
    });

    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');

    uploadCancel.addEventListener('click', closeUploadForm);
    document.addEventListener('keydown', onDocumentKeydown);
  }
};

const showSuccessMessage = () => {
  const successTemplate = document.querySelector('#success').content.cloneNode(true);
  const successMessage = successTemplate.querySelector('.success');

  document.body.append(successMessage);

  function onEscapeKey(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      onSuccessButtonClick();
    }
  }

  function onOutsideClick(evt) {
    if (!evt.target.closest('.success__inner')) {
      onSuccessButtonClick();
    }
  }

  function onSuccessButtonClick() {
    successMessage.remove();
    document.removeEventListener('keydown', onEscapeKey);
    document.removeEventListener('click', onOutsideClick);
  }

  successMessage.querySelector('.success__button').addEventListener('click', onSuccessButtonClick);
  document.addEventListener('keydown', onEscapeKey);
  document.addEventListener('click', onOutsideClick);
};

const showErrorMessage = () => {
  const errorTemplate = document.querySelector('#error').content.cloneNode(true);
  const errorMessage = errorTemplate.querySelector('.error');

  document.body.append(errorMessage);

  function onEscapeKey(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      onErrorButtonClick();
    }
  }

  function onOutsideClick(evt) {
    if (!evt.target.closest('.error__inner')) {
      onErrorButtonClick();
    }
  }

  function onErrorButtonClick() {
    errorMessage.remove();
    document.removeEventListener('keydown', onEscapeKey);
    document.removeEventListener('click', onOutsideClick);
  }

  errorMessage.querySelector('.error__button').addEventListener('click', onErrorButtonClick);
  document.addEventListener('keydown', onEscapeKey);
  document.addEventListener('click', onOutsideClick);
};

const blockSubmitButton = () => {
  submitButton.disabled = true;
  submitButton.textContent = 'Отправляю...';
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Опубликовать';
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    blockSubmitButton();
    sendData(new FormData(uploadForm))
      .then(() => {
        closeUploadForm();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(unblockSubmitButton);
  }
};

const initUploadForm = () => {
  uploadInput.addEventListener('change', onUploadInputChange);
  uploadForm.addEventListener('submit', onFormSubmit);
  Scale.init();
  Effects.init();
};

export {initUploadForm};
