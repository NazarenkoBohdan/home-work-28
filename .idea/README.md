# Slider — Prototype & Class versions (HW 28.1)

Коротко
------
Проєкт містить дві реалізації повнофункціонального слайдера на чистому JavaScript:
- Прототипна версія (з наслідуванням) — `slider-proto.js`
- Класова версія — `slider-class.js`

Обидві версії демонструють:
- динамічну генерацію кнопок і індикаторів,
- автопрогортку з налаштовуваним інтервалом,
- паузу/повтор, hover-pause (в класовій версії),
- drag (перетягування мишею) та touch (тач) підтримку,
- сумісність з різними пристроями (адаптивні стилі).

Запуск локально
---------------
1. Склонуйте репозиторій або просто відкрийте `index.html` у браузері.
2. Рекомендовано запустити локальний сервер (наприклад `npx http-server` або VSCode Live Server) для коректної роботи.

Файли
-----
- `index.html` — головна сторінка з обома демо.
- `style.css` — стилі.
- `slider-proto.js` — прототипна реалізація (DraggableSlider extends SliderProto).
- `slider-class.js` — класова реалізація.
- `README.md` — цей файл.

Git: як створити гілки для здачі
--------------------------------
В репозиторії можна створити окремі гілки, наприклад:

```bash
# 1) ініціалізація (якщо ще немає репо)
git init
git add .
git commit -m "Initial slider project with both prototype and class versions"

# 2) push в origin/main (припускаємо, що репо на GitHub вже створене)
git remote add origin git@github.com:YOURNAME/your-repo.git
git branch -M main
git push -u origin main

# 3) створити гілку prototype (в якій можна залишити лише prototype файли або позначити README)
git checkout -b prototype
git push -u origin prototype

# 4) створити гілку class
git checkout main
git checkout -b class
git push -u origin class
