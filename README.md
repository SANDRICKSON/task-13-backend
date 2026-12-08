# Task 13 — Backend (Node.js / Express / MongoDB)

Express.js + Mongoose REST API პროექტი, რომელიც უზრუნველყოფს მომხმარებლების (`users`), პროექტების (`projects`) და დავალებების (`tasks`) რესურსებს MongoDB Atlas-იდან და კონფიგურირებულია React Frontend-თან CORS-ის საშუალებით სამუშაოდ.

## ტექნოლოგიები
- Node.js & Express.js
- MongoDB Atlas & Mongoose
- `cors` (Cross-Origin Resource Sharing)
- `dotenv`

## ინსტალაცია და გაშვება

1. დააინსტალირეთ დამოკიდებულებები:
```bash
npm install
```

2. შექმენით `.env` ფაილი `.env.example`-ის მიხედვით:
```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

3. გაუშვით სერვერი:
```bash
npm start
```

სერვერი გაეშვება მისამართზე `http://localhost:3000`.

## API Endpoints (Users)
- `GET /api/users` — ყველა მომხმარებლის სია MongoDB-დან (პაროლის ველის გარეშე)
- `GET /api/users/:id` — კონკრეტული მომხმარებელი ID-ის მიხედვით
- `POST /api/users` — ახალი მომხმარებლის შექმნა
- `PUT /api/users/:id` — მომხმარებლის სრული განახლება
- `PATCH /api/users/:id` — მომხმარებლის ნაწილობრივი განახლება
- `DELETE /api/users/:id` — მომხმარებლის წაშლა

## CORS კონფიგურაცია
`server.js`-ში ჩართულია `cors` middleware, რომელიც ნებას რთავს მოთხოვნებს React აპლიკაციის მისამართებიდან (`http://localhost:5173`, `http://localhost:4173`, `http://localhost:3000` და `CLIENT_URL` გარემოს ცვლადიდან).
