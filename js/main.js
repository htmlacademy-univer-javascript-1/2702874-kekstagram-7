import {createPhotos} from './data.js';
import {renderThumbnails} from './render-thumbnails.js';
import {openBigPicture} from './big-picture.js';
import {initUploadForm} from './upload-form.js';

const photos = createPhotos();
const picturesContainer = document.querySelector('.pictures');

renderThumbnails(photos, picturesContainer);

picturesContainer.addEventListener('click', (evt) => {
  const thumbnail = evt.target.closest('.picture');

  if (thumbnail) {
    const photoId = Number(thumbnail.dataset.id);
    const photo = photos.find((item) => item.id === photoId);

    if (photo) {
      openBigPicture(photo);
    }
  }
});

initUploadForm();
