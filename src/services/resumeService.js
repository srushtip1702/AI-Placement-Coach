import { generateAIResponse } from "./geminiService";


export async function analyzeResume(text,role){


const prompt = `

You are an ATS resume expert.

Analyze this resume.

Target Job Role:
${role}


Resume:

${text}



Give output exactly:

ATS SCORE:
(number out of 100)


MATCHING SKILLS:
- skill


MISSING SKILLS:
- skill


STRENGTHS:
- point


IMPROVEMENTS:
- point


Keep it concise.

`;



const result =
await generateAIResponse(prompt);



return result;


}