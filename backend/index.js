import express from 'express';

import cors from 'cors';



const app = express();
app.use(cors());                            
app.get('/api/jokes',(req,res)=>{
    const jokes=[
    {
      "index": 1,
      "title": "Programmer Joke",
      "content": "Why do programmers prefer dark mode? Because light attracts bugs."
    },
    {
      "index": 2,
      "title": "Math Joke",
      "content": "Why was the math book sad? Because it had too many problems."
    },
    {
      "index": 3,
      "title": "Coffee Joke",
      "content": "Why did the coffee file a police report? It got mugged."
    },
    {
      "index": 4,
      "title": "Science Joke",
      "content": "Why can't you trust atoms? Because they make up everything."
    },
    {
      "index": 5,
      "title": "Tech Joke",
      "content": "Why did the computer go to therapy? It had too many bytes of anxiety."
    },
    {
      "index": 6,
      "title": "Food Joke",
      "content": "Why don’t eggs tell jokes? They’d crack each other up."
    },
    {
      "index": 7,
      "title": "Animal Joke",
      "content": "What do you call a bear with no teeth? A gummy bear."
    },
    {
      "index": 8,
      "title": "School Joke",
      "content": "Why did the student eat his homework? Because the teacher said it was a piece of cake."
    },
    {
      "index": 9,
      "title": "Time Joke",
      "content": "I tried to catch fog yesterday. Mist!"
    },
    {
      "index": 10,
      "title": "Office Joke",
      "content": "Why did the employee bring a ladder to work? Because they wanted to reach the next level."
    },
    {
      "index": 11,
      "title": "Coding Joke",
      "content": "There are only 10 types of people in the world: those who understand binary and those who don’t."
    },
    {
      "index": 12,
      "title": "Music Joke",
      "content": "Why did the musician bring a ladder? To reach the high notes."
    },
    {
      "index": 13,
      "title": "Sleep Joke",
      "content": "I’m so good at sleeping, I can do it with my eyes closed."
    },
    {
      "index": 14,
      "title": "Phone Joke",
      "content": "Why did the smartphone go to school? To improve its cell-f-esteem."
    },
    {
      "index": 15,
      "title": "Weather Joke",
      "content": "What’s a tornado’s favorite game? Twister."
    },
    {
      "index": 16,
      "title": "Book Joke",
      "content": "Why did the book join the police? It wanted to go undercover."
    },
    {
      "index": 17,
      "title": "Light Joke",
      "content": "How many programmers does it take to change a light bulb? None, that’s a hardware problem."
    },
    {
      "index": 18,
      "title": "Space Joke",
      "content": "Why don’t aliens eat clowns? Because they taste funny."
    },
    {
      "index": 19,
      "title": "Work Joke",
      "content": "I love deadlines. I like the whooshing sound they make as they fly by."
    },
    {
      "index": 20,
      "title": "Dad Joke",
      "content": "Why did the scarecrow win an award? Because he was outstanding in his field."
    }
  ];
    res.json(jokes)
})      

app.listen(5000,()=>{
    console.log('Server is running on port 5000');
})      



