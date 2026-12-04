import {renderThumbnails} from './render-thumbnails.js';
import {openBigPicture} from './big-picture.js';
import {initUploadForm} from './upload-form.js';
import {getData} from './api.js';
import {showAlert} from './util.js';

const picturesContainer = document.querySelector('.pictures');

getData()
  .then((photos) => {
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
  })
  .catch((err) => {
    showAlert(err.message);
  });

initUploadForm();
