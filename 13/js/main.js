import {renderThumbnails, clearThumbnails} from './render-thumbnails.js';
import {openBigPicture} from './big-picture.js';
import {initUploadForm} from './upload-form.js';
import {getData} from './api.js';
import {showAlert} from './util.js';
import {showFilters, initFilters} from './filters.js';

const picturesContainer = document.querySelector('.pictures');

const renderPhotos = (photos) => {
  clearThumbnails(picturesContainer);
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
};

getData()
  .then((photos) => {
    renderPhotos(photos);
    showFilters();
    initFilters(photos, (filteredPhotos) => {
      clearThumbnails(picturesContainer);
      renderThumbnails(filteredPhotos, picturesContainer);
    });
  })
  .catch((err) => {
    showAlert(err.message);
  });

initUploadForm();
