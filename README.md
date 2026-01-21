# Context Demo (Vite + React + TypeScript)

## Description
Додаток для демонстрації React Context API: глобальна тема та список користувачів.
Дані доступні у вкладених компонентах через `useContext` без передачі пропсів.

## Install & Run

```bash
npm install
npm run dev
```

## Structure
src/context/AppContext.tsx — контекст + провайдер + хук useAppContext

src/components/* — компоненти, що читають дані з контексту

src/App.tsx — сторінка з 2-3 рівнями вкладеності

## Demo
Link: https://react-7hw.netlify.app/