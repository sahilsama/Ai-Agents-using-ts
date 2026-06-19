import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const OLLAMA_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const MODEL_NAME = process.env.OLLAMA_MODEL || 'rafw007/qwen35-claude-coder:4b';

async function sendMessage(message: string) {
    try{
        const response = await axios.post(
            "http://localhost:11434/api/chat",
            {
                model:"qwen3:0.6b",
                messages:[
                    {
                        role: "user",
                        content: message,

                    },
                ],
                stream: false,
            }
        );

        console.log("OLLAMA : ", response.data.message.content);

    } catch(error){
        console.error("Error :", error);
    }
}



sendMessage("Hi, what is your name?")