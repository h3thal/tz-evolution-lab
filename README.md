# Тестовое задание React Native (Evolution Lab)

## Задача: Компонент «Growth Map» (Карта развития)

Этот проект реализует экран со списком модулей обучения для Evolution Lab. Это вертикальный список, где уроки открываются последовательно.

## Вводные данные

Данные о модулях хранятся в компоненте в формате JSON:

```json
[
  { "id": 1, "title": "Welcome Journey", "status": "done" },
  { "id": 2, "title": "Переключение на себя", "status": "active" },
  { "id": 3, "title": "Источник вдохновения", "status": "locked" },
  { "id": 4, "title": "Пространство идей", "status": "locked" },
  { "id": 5, "title": "Финальный тест", "status": "locked" }
]
```

## Состояния модулей

- **done**: Визуально отмечен как пройденный (галочка/цвет)
- **active**: Яркий, призывает нажать (кнопка Play или выделение)
- **locked**: Визуально недоступен (замок/серый цвет)

## Логика работы

- Клик по active -> console.log('Start lesson')
- Клик по locked -> Показать пользователю уведомление, что урок закрыт

## Запуск проекта

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Запустите приложение:
   ```bash
   npx expo start
   ```

В выводе вы найдете опции для открытия приложения в:
- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), ограниченная среда для пробной разработки приложений с Expo
