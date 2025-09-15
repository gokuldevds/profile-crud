---
# 📄 Profile CRUD React Component
A reusable **CRUD (Create, Read, Update, Delete)** React component for managing profiles via REST API. The component connects to the given API endpoint and provides a dynamic UI to **list, create, update, and delete profiles**.
---
## 🚀 Features
* **Read (GET):** Fetch and display profiles in a table.
* **Create (POST):** Add a new profile via form.
* **Update (PUT):** Edit profile details inline.
* **Delete (DELETE):** Remove profiles with a delete button.
* **Generic API Client:** Reusable wrapper for all API calls.(e.g Axios )
* **Reactive UI:** Automatically refreshes on changes.
* **Reusable Component:** Can be extended for other endpoints.
---
## 📡 API Endpoint
Base URL:
```
http://audiorealities-be-lb-1021698519.eu-central-1.elb.amazonaws.com/api/profiles
```
### Endpoints
| Operation | Method | Endpoint         | Example Body                                            |
| --------- | ------ | ---------------- | ------------------------------------------------------- |
| Read      | GET    | `/profiles`      | –                                                       |
| Create    | POST   | `/profiles`      | `{ "name": "John Doe", "email": "john@example.com" }`   |
| Update    | PUT    | `/profiles/{id}` | `{ "name": "Updated", "email": "updated@example.com" }` |
| Delete    | DELETE | `/profiles/{id}` | –                                                       |
---
## 🛠️ Installation
Clone the repo and install dependencies:
```bash
git clone https://github.com/your-org/profile-crud.git
cd profile-crud
npm install
```
---
## ▶️ Usage
Run the development server:
```bash
npm start
```
Open http://localhost:3000 in your browser.
---
## 📂 Project Structure
```
src/
├── api/
│    └── apiClient.js     # Generic Axios API wrapper
├── components/
│    ├── ProfileCRUD.jsx  # Main CRUD container
│    ├── ProfileList.jsx  # Table for listing profiles
│    └── ProfileForm.jsx  # Form for adding/updating profiles
├── App.jsx               # Root application
└── index.js              # React entry point
```
---
## ⚙️ API Client (Reusable)
`src/api/apiClient.js`
```javascript
import axios from "axios";
const apiClient = axios.create({
baseURL: "http://audiorealities-be-lb-1021698519.eu-central-1.elb.amazonaws.com/api",
headers: {
"Content-Type": "application/json",
},
});
export const api = {
get: (url) => apiClient.get(url).then(res => res.data),
post: (url, data) => apiClient.post(url, data).then(res => res.data),
put: (url, data) => apiClient.put(url, data).then(res => res.data),
delete: (url) => apiClient.delete(url).then(res => res.data),
};
```
---
## 🎨 UI Behavior
* **Profile List:** Table with profile data + Edit/Delete buttons.
* **Profile Form:** Add new profiles or edit existing ones.
* **Profile CRUD Container:** Fetches data, manages state, and renders UI.
---
## ✅ Roadmap
* Add **pagination** for large datasets.
* Add **search/filter** functionality.
* Add **form validation**.
* Add **toast notifications** for success/error.
---