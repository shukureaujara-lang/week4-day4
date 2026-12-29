# Contacts API — Restructure Lab

A REST API built with Node.js, Express, TypeScript and Zod.

## 1. Requirements

- Node.js (LTS version recommended)
- VS Code
- Postman (for API testing)

Check that Node.js and npm are installed:

```bash
node -v
npm -v
```

## 2. Open and install

Extract `contacts-api.zip`. Open the extracted `contacts-api` folder in VS Code.

Open **Terminal → New Terminal**, then run:

```bash
npm install
```

## 3. Check and run

Check TypeScript:

```bash
npm run check
```

Start development server:

```bash
npm run dev
```

Expected terminal message:

```text
Server running on port 3000
```

Keep this terminal open while testing. Press `Ctrl + C` to stop the server.

## 4. Test in Postman

Base URL: `http://localhost:3000`

### Create a contact

- Method: `POST`
- URL: `http://localhost:3000/contacts`
- Body → raw → JSON:

```json
{
  "name": "Ahmad Musa",
  "phone": "08012345678",
  "email": "ahmad@gmail.com"
}
```

Expected status: `201 Created`.

### List all contacts

- Method: `GET`
- URL: `http://localhost:3000/contacts`

Expected status: `200 OK`.

### Find one contact

- Method: `GET`
- URL: `http://localhost:3000/contacts/1`

Expected status: `200 OK` if ID 1 exists.

### Update a contact

- Method: `PATCH`
- URL: `http://localhost:3000/contacts/1`
- Body → raw → JSON:

```json
{
  "name": "Ahmad Ibrahim"
}
```

Expected status: `200 OK`.

### Delete a contact

- Method: `DELETE`
- URL: `http://localhost:3000/contacts/1`

Expected status: `200 OK`.

### Test validation (400)

Send this using `POST http://localhost:3000/contacts`:

```json
{
  "name": "A",
  "phone": "123"
}
```

Expected status: `400 Bad Request` with validation details.

### Test missing contact (404)

- Method: `GET`
- URL: `http://localhost:3000/contacts/999`

Expected status: `404 Not Found` if that contact does not exist.

### Test missing route (404)

- Method: `GET`
- URL: `http://localhost:3000/unknown`

Expected status: `404 Not Found`.

## 5. Build and run compiled version

Stop development server with `Ctrl + C`, then run:

```bash
npm run build
npm start
```

## 6. Git

If this folder is already connected to your GitHub repository:

```bash
git status
git add .
git commit -m "Restructure contacts API"
git push origin main
```

If your branch is not named `main`, use your actual branch name.

## Project structure

```text
contacts-api/
├── src/
│   ├── controllers/
│   │   └── contact.controller.ts
│   ├── errors/
│   │   └── NotFoundError.ts
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   ├── logger.ts
│   │   └── validate.ts
│   ├── routes/
│   │   └── contact.routes.ts
│   ├── schemas/
│   │   └── contact.schema.ts
│   ├── services/
│   │   └── contact.service.ts
│   ├── app.ts
│   ├── index.ts
│   └── types.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Important note

This lab uses an in-memory array for storage. Contacts are lost when the server restarts. A database can be added in a later version.
