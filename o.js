document.addEventListener('DOMContentLoaded', () => {
    const bookmarkInput = document.getElementById('bookmarkInput');
    const addBookmarkBtn = document.getElementById('addBookmarkBtn');
    const bookmarkList = document.getElementById('bookmarkList');

    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    renderBookmarks();

    addBookmarkBtn.addEventListener('click', () => {
        const url = bookmarkInput.value.trim();
        if (url) {
            bookmarks.push(url);
            saveBookmarks();
            renderBookmarks();
            bookmarkInput.value = '';
        }
    });

    function renderBookmarks() {
        bookmarkList.innerHTML = '';
        bookmarks.forEach((url, index) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = url;
            a.textContent = url;
            a.target = '_blank';

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Редагувати';
            editBtn.addEventListener('click', () => editBookmark(index));

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Видалити';
            deleteBtn.classList.add('delete');
            deleteBtn.addEventListener('click', () => {
                bookmarks.splice(index, 1);
                saveBookmarks();
                renderBookmarks();
            });

            li.appendChild(a);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            bookmarkList.appendChild(li);
        });
    }

    function editBookmark(index) {
        const newUrl = prompt('Редагувати URL:', bookmarks[index]);
        if (newUrl !== null && newUrl.trim()) {
            bookmarks[index] = newUrl.trim();
            saveBookmarks();
            renderBookmarks();
        }
    }

    function saveBookmarks() {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const saveBtn = document.getElementById('saveBtn');


    const savedData = JSON.parse(localStorage.getItem('formData')) || {};
    usernameInput.value = savedData.username || '';
    passwordInput.value = savedData.password || '';

    saveBtn.addEventListener('click', () => {
        const formData = {
            username: usernameInput.value.trim(),
            password: passwordInput.value.trim()
        };
        localStorage.setItem('formData', JSON.stringify(formData));
        alert('Дані збережено!');
    });
});
const products = [{
        name: 'Продукт 1',
        price: 100,
        description: 'Опис продукту 1'
    },
    {
        name: 'Продукт 2',
        price: 200,
        description: 'Опис продукту 2'
    },
    {
        name: 'Продукт 3',
        price: 300,
        description: 'Опис продукту 3'
    }
];


fetch('src/template.hbs')
    .then(response => response.text())
    .then(templateSource => {
        const template = Handlebars.compile(templateSource);
        renderProducts(products, template);


        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const filteredProducts = products.filter(product => product.name.toLowerCase().includes(query));
            renderProducts(filteredProducts, template);
        });
    })
    .catch(error => console.error('Помилка завантаження шаблона:', error));

function renderProducts(data, template) {
    const productList = document.getElementById('productList');
    productList.innerHTML = template({
        products: data
    });
}