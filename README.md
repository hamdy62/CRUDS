# CRUDS Product Management System

A simple and responsive **CRUDS (Create, Read, Update, Delete, Search)** Product Management System built using **HTML, CSS, and JavaScript**. The application allows users to manage products efficiently with data stored locally using the browser's Local Storage.

## 🚀 Features

- ✅ Create new products
- ✅ Read and display all products
- ✅ Update existing products
- ✅ Delete products individually
- ✅ Delete all products
- ✅ Search products by title
- ✅ Search products by category
- ✅ Automatic total price calculation
- ✅ Local Storage data persistence
- ✅ Responsive and clean user interface

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Browser Local Storage

## 📸 Project Preview

<p align="center">
  <img src="assets/Screenshot1.png" width="900">
</p>

## 📂 Project Structure

```
CRUDS/
│
├── index.html
├── style.css
├── main.js
└── README.md
```

## ⚙️ How It Works

### Product Information

Each product contains:

- Title
- Price
- Tax
- Ads Cost
- Discount
- Total Price (calculated automatically)
- Category
- Count

### Total Price Formula

```javascript
Total = Price + Tax + Ads - Discount
```

### Search Options

Users can search products by:

- Product Title
- Product Category

### Data Storage

All products are stored in the browser's **Local Storage**, allowing data to remain available after page refreshes.

## 🔧 Installation

1. Clone the repository:

```bash
git clone https://github.com/hamdy62/CRUDS.git
```

2. Navigate to the project folder:

```bash
cd CRUDS
```

3. Open `index.html` in your browser.

No additional dependencies or installation steps are required.

## 📚 Learning Objectives

This project was built to practice:

- DOM Manipulation
- JavaScript Arrays & Objects
- Event Handling
- Local Storage
- CRUD Operations
- Dynamic Table Rendering
- Search & Filtering

## 👨‍💻 Author

**Hamdy Alaa**

GitHub: https://github.com/hamdy62

LinkedIn: https://linkedin.com/in/hamdy-alaa

## 📄 License

This project is open-source and available under the MIT License.
