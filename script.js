// получаем элемент для вывода результатов
const resultDiv = document.getElementById("result");

// функция для получения всех постов
async function getAllPosts() {
    // показываем сообщение о загрузке
    resultDiv.innerHTML = 
    '<p class="text-center text-gray-500 animate-pulse">Загрузка постов... </p>';
    
    try {
        // делаем запрос к api для получения всех постов
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        // проверяем статус ответа
        if (res.ok) throw new Error(`HTTP ${res.status}`);
        
        // преобразуем ответ в json
        const posts = await res.json();
        
        // создаем заголовок с количеством постов
        let html = `<h3 class="text-xl font-bold mb-4">Почему ${posts.length} постов (показываем первые 10)</h3>`;
        
        // проходим по первым 10 постам и создаем html для каждого
        posts.slice(0, 10).forEach((post) => {
            html += `
            <div class="mb-6 p-5 border-border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    userId: ${post.userId} * postId: ${post.id}
                </div>
            </div>
            `;
        });
        
        // выводим результат
        resultDiv.innerHTML = html;
    } catch (err) {
        // показываем ошибку если что-то пошло не так
        resultDiv.innerHTML = `
        <p class="text-center text-gray-500 animate-pulse">Ошибка: ${err.message}</p>
        <p class="text-sm text-gray-500 mt-2">Проверьте консоль (f12)</p>
        `;
        console.error(err);
    }
}

// функция для получения поста №5
async function getPost5() {
    // показываем сообщение о загрузке
    resultDiv.innerHTML = 
    '<p class="text-center text-gray-500 animate-pulse">Загрузка поста №5... </p>';
    
    try {
        // делаем запрос к api для получения поста с id=5
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/5');
        // проверяем статус ответа
        if (res.ok) throw new Error(`HTTP ${res.status}`);
        
        // преобразуем ответ в json
        const post = await res.json();
        
        // выводим полученный пост
        resultDiv.innerHTML = 
        `<h3 class="text-xl font-bold mb-4">Пост №5</h3>
        <div class="p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
            <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
            <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
            <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                userId: ${post.userId} * postId: ${post.id}
            </div>
        </div>
        `;
    }
    catch (err) {
        // показываем ошибку если что-то пошло не так
        resultDiv.innerHTML = `<p class="text-red-600 fond-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// функция для создания нового поста через post запрос
async function createPost() {
    // получаем элементы полей ввода
    const titleEl = document.getElementById("title");
    const bodyEl = document.getElementById("body");

    // берем значения из полей или используем значения по умолчанию
    const title = titleEl.value.trim() || "Тестовый заголовок";
    const body = bodyEl.value.trim() || "Тестовый текст поста";

    // показываем сообщение о загрузке
    resultDiv.innerHTML =
    `<p class="text-center text-gray-500 animate-pulse">Отправка POST-запроса...</p>`;

    try {
        // отправляем post запрос на создание нового поста
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // указываем метод post
            headers: { "Content-Type": "application/json" }, // устанавливаем заголовки
            body: JSON.stringify({ title, body, userId: 777 }) // преобразуем данные в json
        });

        // получаем ответ от сервера
        const data = await res.json();

        // выводим результат создания поста
        resultDiv.innerHTML = `
        <h3 class="text-xl font-bold mb-4 text-green-600">POST-запрос успешен</h3>
        <div class="p-5 border border-gray-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
            <p><strong>Статус:</strong> ${res.status} ${res.ok ? "(OK)" : ""}</p>
            <p><strong>Новый id (симуляция):</strong> ${data.id}</p>
            <p><strong>Заголовок:</strong> ${data.title}</p>
            <p class="mt-3 text-sm text-gray-500">Тело: ${data.body.substing(0,120)}${data.body.length > 120 ? ".." : ""}</p>
            </div>
        `;

    } catch (err) {
        // показываем ошибку если что-то пошло не так
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка при создании поста: ${err.message}</p>`;
        console.error(err);
    }
}

// Борников Кирилл Алексеевич