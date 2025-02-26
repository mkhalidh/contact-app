Here's your updated **README** file with the Firebase credentials directly included instead of using `.env`:

---

# Contact App - Firebase Powered Contact Manager

A **React** application to manage contacts with **real-time Firebase Firestore integration**. This app allows users to **add, edit, delete, and search** contacts efficiently while ensuring real-time updates across devices.

## 🚀 Features

✅ **Create & Store Contacts** - Add new contacts and store them in Firebase Firestore.  
✅ **Edit & Update Contacts** - Modify contact details dynamically.  
✅ **Delete Contacts** - Remove contacts from the database.  
✅ **Real-time Updates** - Changes reflect instantly using Firestore.  
✅ **Search Functionality** - Easily find contacts with a search bar.  
✅ **Responsive UI** - Designed with **Flexbox & Grid Layout** for a smooth experience.  
✅ **Formik Integration** - Used **Formik** for form handling and validation.  
✅ **React Portals** - Implemented for modal rendering.  
✅ **Skeleton Loaders** - Used before fetching data for a smooth UX.
✅ **Optimized Code** - Code recycling and modular components for better maintainability.

---

## 🔥 Technologies Used

- **React (Vite)** - Frontend framework
- **Firebase Firestore** - Database for storing contact details
- **Formik** - Form handling and validation
- **React Portals** - Used for rendering modals
- **CSS Flexbox & Grid** - Responsive design
- **CRUD Operations** - Implemented using Firestore
- **State Management** - React Hooks (`useState`, `useEffect`)
- **Skeleton Loading** - Implemented for pre-fetch UI state
---

## 🛠️ Installation & Setup

1. Clone the repository:
   ```sh
   git clone https://github.com/mkhalidh/contact-app
   cd contact-app
   ```
2. Install dependencies:

   ```sh
   npm install
   ```

3. Set up Firebase in your project:

   Inside your project, use the following Firebase configuration in your Firebase setup file (`firebase.js` or `firebaseConfig.js`):

   ```js
   import { initializeApp } from "firebase/app";
   import { getFirestore } from "firebase/firestore";

   const firebaseConfig = {
     apiKey: "your_api_key",
     authDomain: "your_auth_domain",
     projectId: "your_project_id",
     storageBucket: "your_storage_bucket",
     messagingSenderId: "your_sender_id",
     appId: "your_app_id",
   };

   const app = initializeApp(firebaseConfig);
   const db = getFirestore(app);

   export { db };
   ```

4. Run the app:

   ```sh
   npm run dev
   ```

5. Open **http://localhost:5173/** in your browser.

---

## 📸 Screenshots

[!S9](public/S9.jpg)
[!S1](public/S1.jpg)
[!S2](public/S2.jpg)
[!S3](public/S3.jpg)
[!S4](public/S4.jpg)
[!S5](public/S5.jpg)
[!S6](public/S6.jpg)
[!S7](public/S7.jpg)
[!S8](public/S8.jpg)


---

## 📌 How It Works

1. **Adding a Contact** - Users can enter details in the form and submit. The contact gets stored in Firestore.
2. **Editing a Contact** - Clicking on a contact allows users to modify details.
3. **Deleting a Contact** - Users can remove contacts, and they are instantly deleted from Firestore.
4. **Real-time Sync** - Changes reflect immediately across all devices.
5. **Search Feature** - Users can search for contacts using keywords.

---

## 🚀 Future Enhancements

📌 Implement authentication for secure contact storage  
📌 Add profile pictures for contacts  
📌 Dark mode support

---

## 📜 License

This project is open-source and available under the **MIT License**.

---

### Happy Coding! 🚀😊

---


