// =========================================================================
// ПІДСВІТКА КАТЕГОРІЙ (Керування DOM та цикли)
// =========================================================================

const categoryItems = document.querySelectorAll('#categories ul li');
for (let i = 0; i < categoryItems.length; i++) {
    let item = categoryItems[i];
    item.style.padding = '8px 15px';
    item.style.marginBottom = '5px';
    item.style.borderRadius = '5px';
    item.style.listStyleType = 'none';

    if (i === 0) {
        item.style.backgroundColor = '#ffeaa7';
        item.style.fontWeight = 'bold';
        item.textContent = '🔥 ' + item.textContent;
    } else {
        item.style.backgroundColor = '#e8f4f8';
    }
}

// =========================================================================
// ДАНІ: РЕЦЕПТИ ТА КОМЕНТАРІ (Зв'язок 1 до багатьох)
// =========================================================================

let recipesData = [
    {
        id: 1,
        title: "Ситний булгур з м'ясом у мультиварці",
        time: "45 хв",
        ingredients: "М'ясо (300г), Булгур (1 склянка), Вода, Сир",
        instructions: "1. Обсмажте м'ясо.\n2. Додайте булгур і воду.\n3. Увімкніть режим каші."
    }
];

let commentsData = [
    // Зверни увагу на recipeId: 1 - цей комент належить тільки булгуру
    { recipeId: 1, name: "Остап", text: "Ідеально зайшло з карпатською гуслинкою!" }
];

const recipesContainer = document.getElementById('recipes-container');
const recipeForm = document.getElementById('recipe-form');
const toggleFormBtn = document.getElementById('toggle-recipe-form-btn');

// =========================================================================
// ФУНКЦІЯ ВІДМАЛЬОВУВАННЯ (Рецепти + прив'язані коментарі)
// =========================================================================

function renderRecipes() {
    recipesContainer.innerHTML = ''; // Очищаємо екран

    for (let i = 0; i < recipesData.length; i++) {
        let r = recipesData[i];

        // 1. Шукаємо коментарі САМЕ ДЛЯ ЦЬОГО рецепту
        let recipeCommentsHtml = '';
        for (let j = 0; j < commentsData.length; j++) {
            if (commentsData[j].recipeId === r.id) {
                recipeCommentsHtml += `
                    <div style="background: #fdf2e9; padding: 10px; margin-bottom: 5px; border-left: 3px solid #e17055; border-radius: 4px; font-size: 14px;">
                        <strong>${commentsData[j].name}:</strong> ${commentsData[j].text}
                    </div>
                `;
            }
        }

        // Якщо відгуків немає
        if (recipeCommentsHtml === '') {
            recipeCommentsHtml = '<p style="font-size: 14px; color: #777;">Ще немає відгуків. Будьте першим!</p>';
        }

        // 2. Створюємо картку рецепту (разом з блоком коментарів та формою)
        let card = document.createElement('article');
        card.className = 'recipe-card';
        card.style.background = 'white';
        card.style.padding = '15px';
        card.style.borderRadius = '8px';
        card.style.border = '1px solid #dfe6e9';
        
        card.innerHTML = `
            <h3 style="color: #2d3436; margin-bottom: 10px;">${r.title}</h3>
            <p><strong>Час приготування:</strong> ${r.time}</p>
            <p><strong>Інгредієнти:</strong> ${r.ingredients}</p>
            <p style="margin-top:10px;"><strong>Інструкція:</strong><br>${r.instructions}</p>
            <button class="edit-btn" data-id="${r.id}" style="margin-top: 15px; padding: 5px 15px; background-color: #fdcb6e; border: none; border-radius: 4px; cursor: pointer;">✏️ Редагувати</button>
            
            <hr style="margin: 20px 0; border: 0; border-top: 1px solid #eee;">
            
            <div class="recipe-comments-section">
                <h4 style="margin-bottom: 10px; color: #e17055;">Коментарі:</h4>
                <div class="comments-list">${recipeCommentsHtml}</div>
                
                <form class="add-comment-form" data-recipe-id="${r.id}" style="margin-top: 15px; display: flex; flex-direction: column; gap: 8px;">
                    <input type="text" placeholder="Ваше ім'я" required style="padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                    <input type="text" placeholder="Ваш відгук" required style="padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                    <button type="submit" style="padding: 8px; background-color: #00b894; color: white; border: none; border-radius: 4px; cursor: pointer;">Додати відгук</button>
                </form>
            </div>
        `;
        
        recipesContainer.appendChild(card);
    }

    // 3. Вішаємо події кліку на кнопки "Редагувати"
    let editButtons = document.querySelectorAll('.edit-btn');
    for(let j = 0; j < editButtons.length; j++) {
        editButtons[j].addEventListener('click', function(e) {
            let recipeId = parseInt(e.target.getAttribute('data-id'));
            startEditing(recipeId);
        });
    }

    // 4. Вішаємо події на форми додавання коментарів
    let commentForms = document.querySelectorAll('.add-comment-form');
    for(let k = 0; k < commentForms.length; k++) {
        commentForms[k].addEventListener('submit', function(e) {
            e.preventDefault(); // Запобігаємо оновленню сторінки
            let recipeId = parseInt(this.getAttribute('data-recipe-id'));
            let inputs = this.querySelectorAll('input');
            
            // Створюємо новий об'єкт коментаря і прив'язуємо до recipeId
            let newComment = {
                recipeId: recipeId,
                name: inputs[0].value,
                text: inputs[1].value
            };
            
            commentsData.push(newComment); // Додаємо в загальний масив
            renderRecipes(); // Перемальовуємо все, щоб показати новий комент
        });
    }
}

// =========================================================================
// ЛОГІКА ДОДАВАННЯ ТА РЕДАГУВАННЯ РЕЦЕПТУ
// =========================================================================

toggleFormBtn.addEventListener('click', function() {
    if (recipeForm.style.display === 'none') {
        recipeForm.style.display = 'block';
        toggleFormBtn.textContent = '❌ Скасувати / Сховати форму';
        toggleFormBtn.style.backgroundColor = '#d63031';
        document.getElementById('edit-recipe-id').value = '';
        recipeForm.reset();
    } else {
        recipeForm.style.display = 'none';
        toggleFormBtn.textContent = '+ Додати новий рецепт';
        toggleFormBtn.style.backgroundColor = '#0984e3';
    }
});

recipeForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // ВАЛІДАЦІЯ
    let title = document.getElementById('recipe-title').value.trim();
    let time = document.getElementById('recipe-time').value.trim();
    let ingredients = document.getElementById('recipe-ingredients').value.trim();

    if (title === '' || time === '' || ingredients === '') {
        alert('Помилка: Усі основні поля (назва, час, інгредієнти) повинні бути заповнені!');
        return; // Зупиняємо виконання функції
    }

    // СТВОРЕННЯ/ОНОВЛЕННЯ РЕЦЕПТУ
    let editId = document.getElementById('edit-recipe-id').value;
    let newRecipe = {
        title: title,
        time: time,
        ingredients: ingredients,
        instructions: document.getElementById('recipe-instructions').value
    };

    if (editId === '') {
        newRecipe.id = Date.now();
        recipesData.push(newRecipe);
    } else {
        newRecipe.id = parseInt(editId);
        for (let i = 0; i < recipesData.length; i++) {
            if (recipesData[i].id === newRecipe.id) {
                recipesData[i] = newRecipe;
            }
        }
    }

    // ОНОВЛЕННЯ ІНТЕРФЕЙСУ
    recipeForm.style.display = 'none';
    toggleFormBtn.textContent = '+ Додати новий рецепт';
    toggleFormBtn.style.backgroundColor = '#0984e3';
    recipeForm.reset();
    document.getElementById('edit-recipe-id').value = '';
    
    renderRecipes(); 
});

function startEditing(id) {
    let recipeToEdit = null;
    for (let i = 0; i < recipesData.length; i++) {
        if (recipesData[i].id === id) {
            recipeToEdit = recipesData[i];
        }
    }

    if (recipeToEdit) {
        document.getElementById('edit-recipe-id').value = recipeToEdit.id;
        document.getElementById('recipe-title').value = recipeToEdit.title;
        document.getElementById('recipe-time').value = recipeToEdit.time;
        document.getElementById('recipe-ingredients').value = recipeToEdit.ingredients;
        document.getElementById('recipe-instructions').value = recipeToEdit.instructions;

        recipeForm.style.display = 'block';
        toggleFormBtn.textContent = '❌ Скасувати редагування';
        toggleFormBtn.style.backgroundColor = '#d63031';
        recipeForm.scrollIntoView({ behavior: 'smooth' });
    }
}
// =========================================================================
// ЕФЕКТ НАВЕДЕННЯ ЧЕРЕЗ JS (Завдання 2, пункт 4)
// =========================================================================

const navLinks = document.querySelectorAll('nav a');

for (let i = 0; i < navLinks.length; i++) {
    // Коли миша наводиться на елемент
    navLinks[i].addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1)';
        this.style.display = 'inline-block'; // Щоб scale працював коректно
        this.style.transition = 'transform 0.2s';
    });

    // Коли миша забирається з елемента
    navLinks[i].addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
    });
}

// Запуск при завантаженні
renderRecipes();