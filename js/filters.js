const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersElement = document.querySelector('.img-filters');
const filtersForm = filtersElement.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let debounceTimeout = null;

const shuffleArray = (array) => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return shuffleArray(photos).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return [...photos].sort((a, b) => b.comments.length - a.comments.length);
    case Filter.DEFAULT:
    default:
      return photos;
  }
};

const setActiveFilter = (filterId) => {
  const activeButton = filtersElement.querySelector('.img-filters__button--active');
  if (activeButton) {
    activeButton.classList.remove('img-filters__button--active');
  }

  const newActiveButton = filtersElement.querySelector(`#${filterId}`);
  if (newActiveButton) {
    newActiveButton.classList.add('img-filters__button--active');
  }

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
  filtersForm.addEventListener('click', (evt) => {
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

export {showFilters, initFilters, Filter};
