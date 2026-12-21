const createThumbnail = (photo) => {
  const templateContent = document.querySelector('#picture').content;
  const thumbnailFragment = templateContent.cloneNode(true);

  const linkElement = thumbnailFragment.querySelector('.picture');
  const imageElement = thumbnailFragment.querySelector('.picture__img');
  const commentsElement = thumbnailFragment.querySelector('.picture__comments');
  const likesElement = thumbnailFragment.querySelector('.picture__likes');

  linkElement.dataset.id = photo.id;
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  commentsElement.textContent = photo.comments.length;
  likesElement.textContent = photo.likes;

  return thumbnailFragment;
};

const renderThumbnails = (photos, containerElement) => {
  const thumbnailsFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    thumbnailsFragment.append(createThumbnail(photo));
  });

  containerElement.append(thumbnailsFragment);
};

const clearThumbnails = (containerElement) => {
  const thumbnailElements = containerElement.querySelectorAll('.picture');
  thumbnailElements.forEach((thumbnailElement) => thumbnailElement.remove());
};

export {renderThumbnails, clearThumbnails};
