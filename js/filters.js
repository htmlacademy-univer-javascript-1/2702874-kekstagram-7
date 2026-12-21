const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let debounceTimeout = null;

const shufflePhotos = (photos) => {
  const shuffledPhotos = [...photos];
  for (let i = shuffledPhotos.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }
  return shuffledPhotos;
};

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return shufflePhotos(photos).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);
    case Filter.DEFAULT:
    default:
      return photos;
  }
};

const setActiveFilter = (filterId) => {
  const activeButtonElement = filtersElement.querySelector('.img-filters__button--active');
  activeButtonElement.classList.remove('img-filters__button--active');

  const newActiveButtonElement = filtersElement.querySelector(`#${filterId}`);
  newActiveButtonElement.classList.add('img-filters__button--active');

  currentFilter = filterId;
};

const debounce = (callback) => {
  clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(callback, DEBOUNCE_DELAY);
};

const showFilters = () => {
  filtersElement.classList.remove('img-filters--inactive');
};

const initFilters = (photos, renderCallback) => {
  filtersFormElement.addEventListener('click', (evt) => {
    if (!evt.target.classList.contains('img-filters__button')) {
      return;
    }

    const filterId = evt.target.id;
    setActiveFilter(filterId);

    debounce(() => {
      const filteredPhotos = getFilteredPhotos(photos, currentFilter);
      renderCallback(filteredPhotos);
    });
  });
};

export {showFilters, initFilters};
