import express from 'express';
import validateRegistration from './validate.middleware.js';


const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/register',validateRegistration, (req, res) => {
    const { username, email, password } = req.body;
    console.log('Received registration data:', { username, email, password });
  // Handle user registration logic here
  res.send('User registered successfully!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});