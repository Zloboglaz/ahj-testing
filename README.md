# Credit Card Validator

[![Build status](https://github.com/Zloboglaz/ahj-testing/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Zloboglaz/ahj-testing/actions/workflows/deploy.yml)

Домашнее задание по теме «Организация тестирования» на курсе Нетологии.

Сделал небольшое приложение для проверки номера банковской карты.

Приложение умеет:

- Проверять номер карты по алгоритму Луна.
- Определять платёжную систему: Visa, Mastercard, American Express или Мир.
- Показывать сообщение, если номер введён неправильно.
- Принимать номера с пробелами.

## Запуск проекта

Для запуска нужны Node.js и Yarn.

Установка зависимостей:

```bash
yarn install
```

Запуск приложения:

```bash
yarn start
```

После запуска приложение откроется в браузере.

## Тестирование

Запуск тестов:

```bash
yarn test
```

Проверка ESLint:

```bash
yarn lint
```

Сборка проекта:

```bash
yarn build
```

Для проверки функций используются тесты Jest.

## Ссылка на проект

[Открыть Credit Card Validator](https://zloboglaz.github.io/ahj-testing/)
