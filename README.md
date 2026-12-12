# URTunes Project Website

This website was developed to showcase our COMP 3350 project, URTunes. It provides an overview of our application, its main features, a product demonstration, team member contributions, and our project postmortem.

## Access the Website

The site is hosted on GitHub Pages: [https://cmarcoa.github.io/urtunes-website/](https://cmarcoa.github.io/urtunes-website/)

## Requirements

Before running the website, make sure you have:

- Node.js (version 24 recommended)
- npm (included when installing Node.js)

Node.js can be downloaded from https://nodejs.org/.

## How to Run the Website

**1. Navigate to the website directory from the project root:**

`cd website`

**2. Install the required dependencies:**

`npm ci`

This automatically installs React, Vite, and all other dependencies used by the website.

**3. Start the development server:**

`npm run dev`

**4. Open the local URL displayed in the terminal.**

The default URL is usually http://localhost:5173/.

To stop the server, press `Ctrl + C` in the terminal.

## Technologies Used

- **React** - Building reusable UI components
- **JavaScript** - Handling website functionality
- **CSS** - Styling, layouts and animations
- **Vite** - Running and building the website
- **Lucide React** - Providing icons used throughout the website

## Building the Website

To generate a production-ready version of the website, run:

`npm run build`

The generated files will be located in the `dist/` directory.

The website is separate from the Android application and does not require an Android emulator or Gradle to run.
