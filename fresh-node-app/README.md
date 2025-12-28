# KESHAVSOFT-TASK2 - Meeting Point Demo Website

## Overview

This is a demonstration project for **Meeting Point**, a fast-food center website built using:

- **Node.js** with **Express** as the server framework
- **Nunjucks** templating engine for dynamic HTML rendering
- **Bootstrap 5** for responsive UI design
- Static assets served from the `public` folder (CSS, JS, Images)

The project includes the following pages:

- Home: Product menu with categories and food items displayed dynamically.
- About: Information about Meeting Point's vision, mission, and highlights.
- Contact: Support contact details.

## Folder Structure

KESHAVSOFT-TASK2/
└── fresh-node-app/
├── node_modules/ # Installed dependencies
├── public/ # Static files accessible by browser
│ ├── css/ # Stylesheets (style.css)
│ ├── images/ # Logo, header, and product images
│ └── js/ # Frontend JavaScript files (if any)
├── views/ # Nunjucks templates
│ ├── layout.njk # Base layout with navbar and footer
│ ├── home.njk # Home page template
│ ├── about.njk # About page template
│ └── contact.njk # Contact page template
├── app.js # Express server and route definitions
├── package.json # Project metadata and dependencies
└── package-lock.json # Exact dependency versions



## How to Run

1. Make sure you have [Node.js](https://nodejs.org/) installed.

2. Navigate to the project folder:

```bash
cd KESHAVSOFT-TASK2/fresh-node-app

3.Install dependencies:
  npm install
4.Start the server:
   node app.js

5.Open your browser and visit:
  http://localhost:3000
  


You can navigate to:

/ for Home page

/about for About page

/contact for Contact page

Features

Responsive navigation bar using Bootstrap

Dynamic product listing using Nunjucks template loops

Clean and modular template design with layout inheritance

Static assets served correctly for CSS, JS, and images

Footer with brand info, quick links, categories, and contact details

Notes

This project is a demo and not meant for production use.

You can easily extend it by adding more routes, products, or features.

Images are stored in public/images and should match the filenames used in templates.

Thank you for reviewing my submission!

Author: Mahendra Cheerla
Date: December 2025