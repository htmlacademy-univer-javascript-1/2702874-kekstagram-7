import {renderThumbnails, clearThumbnails} from './render-thumbnails.js';
import {openBigPicture} from './big-picture.js';
import {initUploadForm} from './upload-form.js';
import {getData} from './api.js';
import {showAlert} from './util.js';
import {showFilters, initFilters} from './filters.js';

const picturesContainerElement = document.querySelector('.pictures');

const renderPhotos = (photos) => {
  clearThumbnails(picturesContainerElement);
  renderThumbnails(photos, picturesContainerElement);

  picturesContainerElement.addEventListener('click', (evt) => {
    const thumbnailElement = evt.target.closest('.picture');

    if (thumbnailElement) {
      const photoId = Number(thumbnailElement.dataset.id);
      const photo = photos.find((photoItem) => photoItem.id === photoId);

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
      clearThumbnails(picturesContainerElement);
      renderThumbnails(filteredPhotos, picturesContainerElement);
    });
  })
  .catch((error) => {
    showAlert(error.message);
  });

initUploadForm();
