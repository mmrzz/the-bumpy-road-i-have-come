document.querySelector('.js-search-button').addEventListener('click', () => {
    search();
});

document.querySelector('.js-search-bar').addEventListener('keydown', (keys) => {
    if (keys.key === 'Enter') {
        search();
    }
});

function search() {
    const searchValue = document.querySelector('.js-search-bar').value;

    window.location.href = `amazon.html?q=${searchValue}`

}