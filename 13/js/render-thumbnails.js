const createThumbnail = (photo) => {
  const template = document.querySelector('#picture').content;
  const element = template.cloneNode(true);

  const link = element.querySelector('.picture');
  const img = element.querySelector('.picture__img');
  const comments = element.querySelector('.picture__comments');
  const likes = element.querySelector('.picture__likes');

  link.dataset.id = photo.id;
  img.src = photo.url;
  img.alt = photo.description;
  comments.textContent = photo.comments.length;
  likes.textContent = photo.likes;

  return element;
};

const renderThumbnails = (photos, container) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createThumbnail(photo));
  });

  container.append(fragment);
};

const clearThumbnails = (container) => {
  const thumbnails = container.querySelectorAll('.picture');
  thumbnails.forEach((thumbnail) => thumbnail.remove());
};

export {renderThumbnails, clearThumbnails};
