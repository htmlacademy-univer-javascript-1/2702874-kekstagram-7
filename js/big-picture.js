const COMMENTS_PER_LOAD = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentsContainerElement = bigPictureElement.querySelector('.social__comments');
const shownCommentsCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPictureElement.querySelector('.social__comment-total-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const bigPictureCancelElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;
let documentKeydownHandler = null;

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = 35;
  avatarElement.height = 35;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.append(avatarElement, textElement);

  return commentElement;
};

const renderComments = () => {
  commentsContainerElement.innerHTML = '';

  const commentsFragment = document.createDocumentFragment();
  const commentsToShow = currentComments.slice(0, shownCommentsCount);

  commentsToShow.forEach((comment) => {
    commentsFragment.append(createCommentElement(comment));
  });
  commentsContainerElement.append(commentsFragment);

  shownCommentsCountElement.textContent = shownCommentsCount;
  totalCommentsCountElement.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  } else {
    commentsLoaderElement.classList.remove('hidden');
  }
};

const onCommentsLoaderClick = () => {
  shownCommentsCount += COMMENTS_PER_LOAD;
  if (shownCommentsCount > currentComments.length) {
    shownCommentsCount = currentComments.length;
  }
  renderComments();
};

commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);

const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', documentKeydownHandler);
  documentKeydownHandler = null;
};

const onBigPictureCancelClick = () => {
  closeBigPicture();
};

bigPictureCancelElement.addEventListener('click', onBigPictureCancelClick);

const openBigPicture = (photo) => {
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImageElement.src = photo.url;
  bigPictureImageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  socialCaptionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = Math.min(COMMENTS_PER_LOAD, currentComments.length);

  documentKeydownHandler = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeBigPicture();
    }
  };
  document.addEventListener('keydown', documentKeydownHandler);

  renderComments();
};

export {openBigPicture};
