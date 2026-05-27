// В Node.js по умолчанию вместо "import" используется функция "require"
const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = 5000;

// Определяем путь к файлу, где будут храниться задачи.
// __dirname — это специальная переменная Node.js, которая означает "папка, где лежит этот файл"
const FILE_PATH = path.join(__dirname, "database.json");

// --- НАСТРОЙКА ПРОСЛОЕК (MIDDLEWARE) ---

app.use(cors()); // Разрешаем нашему React-сайту слать запросы к этому серверу
app.use(express.json()); // Учим сервер автоматически превращать входящий JSON-текст в JS-объекты

// --- ТЕСТОВЫЙ МАРШРУТ ---
// Проверяем, жива ли система. Если зайти на http://localhost:5000/ — увидим этот текст
app.get("/", (req, res) => {
  res.send("server launched! 🚀");
});

// --- ЗАПУСК СЛУШАТЕЛЯ ---
// Говорим серверу круглосуточно слушать порт 5000
app.listen(PORT, () => {
  console.log(`Сервер работает на порту ${PORT}`);
});

const readTasks = async () => {
  try {
    // Ждем (await), пока файл прочитается, не блокируя остальных
    const fileData = await fs.readFile(FILE_PATH, "utf-8");
    return JSON.parse(fileData);
  } catch (error) {
    // В асинхронном fs нет удобного existsSync.
    // Вместо этого мы пытаемся прочитать файл. Если файла нет, Node.js выдаст ошибку с кодом 'ENOENT'.
    // Если это именно та ошибка, мы просто возвращаем пустой массив (как при первом запуске).
    if (error.code === "ENOENT") {
      return [];
    }
    // Если ошибка какая-то другая (нет прав доступа и т.д.), пробрасываем её дальше
    throw error;
  }
};

const writeTasks = async (tasks) => {
  const dataString = JSON.stringify(tasks, null, 2);
  // Ждем, пока данные запишутся на диск
  await fs.writeFile(FILE_PATH, dataString);
};

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await readTasks(); // 👈 Добавили await
    res.json(tasks);
  } catch (error) {
    console.error(error);
    // 500 - стандартный код статуса, если на сервере что-то сломалось
    res.status(500).json({ message: "Ошибка при чтении базы данных" });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const tasks = await readTasks(); // 👈 Добавили await
    const newTask = req.body;

    tasks.push(newTask);

    await writeTasks(tasks); // 👈 Добавили await

    res.json(newTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Ошибка при сохранении задачи" });
  }
});

// 3. Обновить задачу (PUT-запрос)
// :id — это динамический параметр, туда будет прилетать ID редактируемой задачи
app.put("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id); // Достаем id из URL и превращаем в число
    const updatedData = req.body; // Получаем измененный текст или статус из React

    let tasks = await readTasks();

    // Ищем задачу в массиве и обновляем её поля
    tasks = tasks.map((task) => {
      if (task.id === id) {
        // Склеиваем старую задачу с новыми изменениями
        return { ...task, ...updatedData };
      }
      return task;
    });

    await writeTasks(tasks);
    res.json({ message: "Задача успешно обновлена" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Ошибка при обновлении задачи" });
  }
});

// 4. Удалить задачу (DELETE-запрос)
app.delete("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id); // Достаем id из URL

    const tasks = await readTasks();

    // Фильтруем массив: оставляем все задачи, кроме той, у которой совпал id
    const filteredTasks = tasks.filter((task) => task.id !== id);

    await writeTasks(filteredTasks);
    res.json({ message: "Задача успешно удалена" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Ошибка при удалении задачи" });
  }
});
