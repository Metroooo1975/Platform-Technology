const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// *** STUDENT INFO ***
const FULL_NAME = "Mark Angelo Hernandez";
const CLASS_SECTION = "NT-4101";
const QUOTE = "Innovate, Create, Elevate";

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Student Info</title>

        <style>
          body {
            font-family: 'Segoe UI', sans-serif;
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            color: #fff;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .card {
            background: white;
            color: #333;
            padding: 2.5rem;
            border-radius: 18px;
            width: 420px;
            text-align: center;
            box-shadow: 0 12px 30px rgba(0,0,0,0.2);
            animation: floatIn 1s ease-out;
          }

          @keyframes floatIn {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .profile-img {
            width: 130px;
            height: 130px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 1rem;
            box-shadow: 0 5px 12px rgba(0,0,0,0.25);
            animation: fadeZoom 1.3s ease-out;
          }

          @keyframes fadeZoom {
            from { opacity: 0; transform: scale(0.5); }
            to { opacity: 1; transform: scale(1); }
          }

          h1 {
            font-size: 1.8rem;
            margin: 0.5rem 0;
          }

          .section {
            background: #f1f1f1;
            padding: 0.6rem 1rem;
            border-radius: 10px;
            display: inline-block;
            margin: 0.5rem 0;
            font-weight: bold;
          }

          .quote {
            margin-top: 1rem;
            font-style: italic;
            font-size: 1.1rem;
            color: #444;
          }

          .card:hover {
            box-shadow: 0 0 25px #8ab4f8;
            transition: 0.3s;
          }
        </style>
      </head>

      <body>
        <div class="card">
          <img src="https://i.ibb.co/KcFJf6Sy/541a9cbb-f144-4f0a-baac-afa1f12c06bb.jpg" class="profile-img" />


          <h1>${FULL_NAME}</h1>
          <div class="section">${CLASS_SECTION}</div>

          <p class="quote">"${QUOTE}"</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
console.log(`Server listening on port ${PORT}`);
});

