# MainCraft

MainCraft is a static multi-page website created for the Full Stack Web Development Internship - Task 3 assignment.

## Features

- Home, About, Contact, and Submissions pages
- Responsive navigation and page layouts
- Contact form with client-side validation
- LocalStorage saving for valid form submissions
- Dynamic submissions page that displays saved browser data
- Clear-all control for local records

## Folder Structure

```text
MainCraft/
|
├── index.html
├── about.html
├── contact.html
├── submissions.html
|
├── css/
│   ├── style.css
│   ├── about.css
│   ├── contact.css
│   └── submission.css
|
├── js/
│   ├── script.js
│   └── submission.js
|
├── images/
│   ├── hero.jpg
│   ├── about.jpg
│   ├── logo.png
│   └── technology.jpg
|
└── README.md
```

## How To Run

Open `index.html` in a browser. To test the assignment workflow, submit the form on `contact.html`, then open `submissions.html` to view the saved data.

## LocalStorage Key

```text
maincraftSubmissions
```

The data is stored only in the current browser and can be cleared from the Submissions page.
