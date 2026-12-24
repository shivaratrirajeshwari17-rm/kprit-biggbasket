# BigBasket – Online Grocery Shopping App

BigBasket is a grocery shopping web application built with React. Browse products by category, manage a shopping cart, and complete an order with QR-code payment.

## Features

- Home page and responsive interface
- Vegetable, non-vegetarian, and ice cream product categories
- Shopping cart with add, remove, and quantity controls
- User registration and login
- QR code generated from the cart total
- Order confirmation emails using EmailJS
- About Us page

## Technologies

- **Frontend:** React, JavaScript, HTML, CSS
- **Routing:** React Router DOM
- **State management:** Redux Toolkit and React Redux
- **Libraries:** React Icons, React Toastify, React QR Code, React Hook Form, EmailJS
- **Build tool:** Vite
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js and npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shivaratrirajeshwari17-rm/kprit-biggbasket.git
   ```

2. Move into the application directory:

   ```bash
   cd kprit-biggbasket/biggbasket-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. To create a production build:

   ```bash
   npm run build
   ```

## EmailJS Configuration

To enable order confirmation emails:

1. Create an EmailJS account and configure an email service and template.
2. Configure the EmailJS Service ID, Template ID, and Public Key as required by the application.
3. Do not commit credentials or private secrets to the repository. Values used in a browser application are visible to users, so configure EmailJS restrictions and never expose private keys or server-side secrets in frontend code.

## Deployment

The application is deployed with Vercel and connected to GitHub for automatic deployments.

## Project Objective

This educational project aims to provide a convenient platform for customers to browse grocery products, manage a cart, and place orders.

## Developer

**S. Rajeshwari**

B.Tech – Artificial Intelligence and Machine Learning

Kommuri Pratap Reddy Institute of Technology (KPRIT), Hyderabad

## License

This project was developed for educational purposes.
