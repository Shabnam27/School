// Initial Mock Data (if localStorage is empty)
const initialNews = [
  {
    id: 1,
    title: "Победа в олимпиаде по математике!",
    content:
      "Ученики 10-А класса заняли первое место в городской олимпиаде. Поздравляем победителей и желаем дальнейших успехов!",
    date: "2023-10-25",
    topic: "science",
    class: "9-11",
    image:
      "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Осенний бал",
    content:
      "Приглашаем всех на ежегодный осенний бал, который состоится в актовом зале. Дресс-код: вечерние наряды.",
    date: "2023-11-01",
    topic: "events",
    class: "5-8",
    image:
      "https://images.unsplash.com/photo-1514525253440-b393452e8d26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Спартакиада между классами",
    content:
      "На стадионе школы прошла спартакиада. Участвовали команды с 5 по 11 классы. Было много эмоций и борьбы!",
    date: "2023-09-15",
    topic: "sport",
    class: "5-8",
    image:
      "https://images.unsplash.com/photo-1576610616656-53aa22054614?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

// Initialize LocalStorage if empty
if (!localStorage.getItem("schoolNewspaperData")) {
  localStorage.setItem("schoolNewspaperData", JSON.stringify(initialNews));
}

// DOM Elements
const newsContainer = document.getElementById("news-container");
const filterDate = document.getElementById("filter-date");
const filterTopic = document.getElementById("filter-topic");
const filterClass = document.getElementById("filter-class");
const adminBtn = document.getElementById("admin-btn");
const adminModal = document.getElementById("admin-modal");
const closeModal = document.querySelector(".close-modal");
const addNewsForm = document.getElementById("add-news-form");
const adminNewsListUl = document.getElementById("admin-news-list-ul");

// Render News Function
function renderNews() {
  let news = JSON.parse(localStorage.getItem("schoolNewspaperData")) || [];

  // Filtering
  const topicValue = filterTopic.value;
  const classValue = filterClass.value;
  const dateValue = filterDate.value;

  let filteredNews = news.filter((item) => {
    const matchTopic = topicValue === "all" || item.topic === topicValue;
    const matchClass =
      classValue === "all" || item.class === "all" || item.class === classValue;
    return matchTopic && matchClass;
  });

  // Sorting
  filteredNews.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateValue === "newest" ? dateB - dateA : dateA - dateB;
  });

  // Clear Container
  newsContainer.innerHTML = "";

  // Create Elements
  filteredNews.forEach((item) => {
    const card = document.createElement("div");
    card.className = "news-card";

    // Topic Translation map
    const topicMap = {
      sport: "Спорт",
      science: "Наука",
      events: "Мероприятия",
      art: "Творчество",
    };

    const imageStyle = item.image
      ? `background-image: url('${item.image}')`
      : "background-color: #ccc;";

    card.innerHTML = `
            <div class="news-image" style="${imageStyle}"></div>
            <div class="news-content">
                <div class="news-meta">
                    <span class="news-tag">${topicMap[item.topic] || item.topic}</span>
                    <span>${new Date(item.date).toLocaleDateString("ru-RU")}</span>
                </div>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-excerpt">${item.content}</p>
                <small style="color: #999; margin-top: 10px; display: block;">Для: ${item.class === "all" ? "Всех" : item.class} кл.</small>
            </div>
        `;
    newsContainer.appendChild(card);
  });

  renderAdminList();
}

// Render Admin List Function
function renderAdminList() {
  let news = JSON.parse(localStorage.getItem("schoolNewspaperData")) || [];
  adminNewsListUl.innerHTML = "";

  news.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${item.title.substring(0, 30)}...</span>
            <button class="btn-delete" onclick="deleteNews(${item.id})">Удалить</button>
        `;
    adminNewsListUl.appendChild(li);
  });
}

// Add News Function
addNewsForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("news-title").value;
  const topic = document.getElementById("news-topic").value;
  const classVal = document.getElementById("news-class").value;
  const content = document.getElementById("news-content").value;
  const image = document.getElementById("news-image").value;

  const newNewsItem = {
    id: Date.now(),
    title,
    topic,
    class: classVal,
    content,
    image,
    date: new Date().toISOString().split("T")[0], // today's date YYYY-MM-DD
  };

  let news = JSON.parse(localStorage.getItem("schoolNewspaperData")) || [];
  news.push(newNewsItem);
  localStorage.setItem("schoolNewspaperData", JSON.stringify(news));

  addNewsForm.reset();
  renderNews();
  alert("Новость добавлена!");
});

// Delete News Function (Exposed to global scope for onclick)
window.deleteNews = function (id) {
  if (confirm("Вы уверены, что хотите удалить эту новость?")) {
    let news = JSON.parse(localStorage.getItem("schoolNewspaperData")) || [];
    news = news.filter((item) => item.id !== id);
    localStorage.setItem("schoolNewspaperData", JSON.stringify(news));
    renderNews();
  }
};

// Event Listeners for Filters
filterDate.addEventListener("change", renderNews);
filterTopic.addEventListener("change", renderNews);
filterClass.addEventListener("change", renderNews);

// Admin Modal Toggle
adminBtn.addEventListener("click", () => {
  const password = prompt("Введите пароль администратора (по умолчанию 1234):");
  if (password === "1234") {
    adminModal.classList.add("active");
  } else if (password !== null) {
    alert("Неверный пароль!");
  }
});

closeModal.addEventListener("click", () => {
  adminModal.classList.remove("active");
});

// Initial Render
renderNews();
