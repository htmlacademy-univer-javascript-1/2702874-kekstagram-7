import {createPhotos} from './data.js';
import {renderThumbnails} from './render-thumbnails.js';

const photos = createPhotos();
const picturesContainer = document.querySelector('.pictures');

renderThumbnails(photos, picturesContainer);

