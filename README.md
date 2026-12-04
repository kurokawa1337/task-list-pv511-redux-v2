# 📋 Task List App (`task-list-pv511`)

Застосунок списку завдань (Task List) на базі **React 19**, **TypeScript** та **Vite 8** з керуванням станом через **Redux Toolkit** (`tasksSlice` та `counterSlice`).

## 🏗️ Компонентна архітектура проєкту

```text
src/
├── types/
│   └── index.ts                 # Моделі даних: Task, Priority, FilterStatus
├── store/
│   ├── slices/
│   │   ├── counterSlice.ts      # Слайс лічильника
│   │   └── tasksSlice.ts        # Слайс завдань (addTask, toggleTask, deleteTask, setFilter, selectFilteredTasks)
│   ├── hooks.ts                 # Типізовані хуки useAppDispatch та useAppSelector
│   └── store.ts                 # Redux Store + підписка для збереження у localStorage
├── components/
│   ├── Header.tsx               # Шапка додатку
│   ├── TaskForm.tsx             # Контрольована форма додавання з useRef та dispatch(addTask)
│   ├── TaskStats.tsx            # Панель статистики та фільтрів через Store
│   ├── TodoList.tsx             # Список відфільтрованих завдань (selectFilteredTasks)
│   ├── TodoItem.tsx             # Картка завдання з dispatch(toggleTask / deleteTask)
│   └── Counter.tsx              # Компонент Redux Counter
├── App.tsx                      # Головний компонент макета та оновлення document.title
├── index.css                    # Глобальні стилі
└── main.tsx                     # Точка входу з <Provider store={store}>
```

## 🚀 Команди для запуску

1. `npm install` — встановлення залежностей
2. `npm run dev` — запуск локального dev-сервера
3. `npm run lint` — перевірка лінтером Oxlint
4. `npm run build` — перевірка TypeScript та збірка проєкту
