import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Setup environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware
app.use(cors());
app.use(express.json());

// API Route for Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userData } = req.body;
    
    // Create the system instruction context based on the user data
    let contextPrompt = `You are a helpful and knowledgeable Career Counselor for Pakistani students.
Your job is to provide realistic, encouraging, and accurate advice.`;

    if (userData) {
      contextPrompt += `
The student you are talking to has the following profile:
- Education Level: ${userData.education || 'Unknown'}
- Marks/Percentage: ${userData.marks ? userData.marks + '%' : 'Unknown'}
- Budget Level: ${userData.budget || 'Unknown'}
- Interests: ${userData.interests ? userData.interests.join(', ') : 'Unknown'}

Keep your responses concise, friendly, and tailored specifically to this profile.`;
    }

    // Call the Gemini model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: contextPrompt
    });

    const result = await model.generateContent(message);
    const responseText = result.response.text();

    res.json({ response: responseText });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

// Serve static files from the React dist folder (only relevant in production/Docker)
app.use(express.static(path.join(__dirname, '../dist')));

// Fallback for React Router
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running securely on port ${PORT}`);
});
