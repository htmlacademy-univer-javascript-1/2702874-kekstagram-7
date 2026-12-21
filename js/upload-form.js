import {Scale} from './scale.js';
import {Effects} from './effects.js';
import {sendData} from './api.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[A-Za-zА-Яа-яЁё0-9]{1,19}$/;

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadInputElement = document.querySelector('.img-upload__input');
const uploadOverlayElement = document.querySelector('.img-upload__overlay');
const uploadCancelElement = document.querySelector('.img-upload__cancel');
const hashtagInputElement = document.querySelector('.text__hashtags');
const descriptionInputElement = document.querySelector('.text__description');
const submitButtonElement = document.querySelector('.img-upload__submit');
const previewImageElement = document.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

let documentKeydownHandler = null;

const splitHashtags = (value) => value
  .trim()
  .split(/\s+/)
  .filter((hashtag) => hashtag.length > 0);

const getHashtagsErrorMessage = (value) => {
  const hashtags = splitHashtags(value);

  if (hashtags.length === 0) {
    return '';
  }

  if (hashtags.length > MAX_HASHTAGS) {
    return `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`;
  }

  if (!hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag))) {
    return 'Хэш-тег содержит недопустимые символы';
  }

  const normalizedHashtags = hashtags.map((hashtag) => hashtag.toLowerCase());
  if (new Set(normalizedHashtags).size !== hashtags.length) {
    return 'Хэш-теги повторяются';
  }

  return '';
};

const isHashtagsValid = (value) => getHashtagsErrorMessage(value) === '';

const isDescriptionValid = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(
  hashtagInputElement,
  isHashtagsValid,
  getHashtagsErrorMessage,
  1,
  false
);

pristine.addValidator(
  descriptionInputElement,
  isDescriptionValid,
  `Длина комментария не может составлять больше ${MAX_DESCRIPTION_LENGTH} символов`,
  2,
  false
);

const isEscapeKey = (evt) => evt.key === 'Escape';

const isInputFocused = () => document.activeElement === hashtagInputElement
  || document.activeElement === descriptionInputElement;

const resetForm = () => {
  uploadFormElement.reset();
  uploadInputElement.value = '';
  pristine.reset();
  Scale.reset();
  Effects.reset();
  previewImageElement.src = 'img/upload-default-image.jpg';
  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

const closeUploadForm = () => {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  resetForm();

  uploadCancelElement.removeEventListener('click', closeUploadForm);
  document.removeEventListener('keydown', documentKeydownHandler);
  documentKeydownHandler = null;
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !isInputFocused() && !document.querySelector('.error')) {
    evt.preventDefault();
    closeUploadForm();
  }
};

const onUploadInputChange = () => {
  if (uploadInputElement.files.length > 0) {
    const file = uploadInputElement.files[0];
    const fileURL = URL.createObjectURL(file);

    previewImageElement.src = fileURL;
    effectPreviewElements.forEach((previewElement) => {
      previewElement.style.backgroundImage = `url(${fileURL})`;
    });

    uploadOverlayElement.classList.remove('hidden');
    document.body.classList.add('modal-open');

    uploadCancelElement.addEventListener('click', closeUploadForm);
    documentKeydownHandler = onDocumentKeydown;
    document.addEventListener('keydown', documentKeydownHandler);
  }
};

const showMessage = (templateSelector, messageClassName, innerClassName, buttonClassName) => {
  const templateContent = document.querySelector(templateSelector).content.cloneNode(true);
  const messageElement = templateContent.querySelector(`.${messageClassName}`);
  const buttonElement = messageElement.querySelector(`.${buttonClassName}`);

  document.body.append(messageElement);

  const onMessageAction = (evt) => {
    const isEscape = evt.type === 'keydown' && isEscapeKey(evt);
    const isButtonClick = evt.type === 'click' && evt.target.closest(`.${buttonClassName}`);
    const isOutsideClick = evt.type === 'click' && !evt.target.closest(`.${innerClassName}`);

    if (!isEscape && !isButtonClick && !isOutsideClick) {
      return;
    }

    if (isEscape) {
      evt.preventDefault();
    }

    messageElement.remove();
    document.removeEventListener('keydown', onMessageAction);
    messageElement.removeEventListener('click', onMessageAction);
    buttonElement.removeEventListener('click', onMessageAction);
  };

  buttonElement.addEventListener('click', onMessageAction);
  document.addEventListener('keydown', onMessageAction);
  messageElement.addEventListener('click', onMessageAction);
};

const showSuccessMessage = () => {
  showMessage('#success', 'success', 'success__inner', 'success__button');
};

const showErrorMessage = () => {
  showMessage('#error', 'error', 'error__inner', 'error__button');
};

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = 'Отправляю...';
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = 'Опубликовать';
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    blockSubmitButton();
    sendData(new FormData(uploadFormElement))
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
  uploadInputElement.addEventListener('change', onUploadInputChange);
  uploadFormElement.addEventListener('submit', onFormSubmit);
  Scale.init();
  Effects.init();
};

export {initUploadForm};
