const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentsContainer = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsCountElement = socialCommentCount.querySelector('.comments-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_PER_LOAD = 5;

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.append(avatar, text);

  return commentElement;
};

const renderComments = () => {
  commentsContainer.innerHTML = '';

  const fragment = document.createDocumentFragment();
  const commentsToShow = currentComments.slice(0, shownCommentsCount);

  commentsToShow.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });
  commentsContainer.append(fragment);

  // Обновляем текстовый узел перед span.comments-count
  const textNode = Array.from(socialCommentCount.childNodes).find(
    (node) => node.nodeType === Node.TEXT_NODE
  );
  if (textNode) {
    textNode.textContent = `${shownCommentsCount} из `;
  }
  commentsCountElement.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const onCommentsLoaderClick = () => {
  shownCommentsCount += COMMENTS_PER_LOAD;
  if (shownCommentsCount > currentComments.length) {
    shownCommentsCount = currentComments.length;
  }
  renderComments();
};

commentsLoader.addEventListener('click', onCommentsLoaderClick);

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

const onBigPictureCancelClick = () => {
  closeBigPicture();
};

bigPictureCancel.addEventListener('click', onBigPictureCancelClick);
document.addEventListener('keydown', onDocumentKeydown);

const openBigPicture = (photo) => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = Math.min(COMMENTS_PER_LOAD, currentComments.length);

  renderComments();
};

export {openBigPicture};
