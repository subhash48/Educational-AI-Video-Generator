import { NextRequest, NextResponse } from "next/server";
import { client } from "@/config/openai";
import { Course_config_prompt } from "@/data/Prompt";
import { coursesTable } from "@/config/schema";
import { db } from "@/config/db";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
    const { userInput, courseId, type } = await req.json();
    const user = await currentUser();

    console.log("ENDPOINT:", process.env.AZURE_OPENAI_ENDPOINT);
    console.log("DEPLOYMENT:", process.env.AZURE_OPENAI_DEPLOYMENT_NAME);
    console.log("VERSION:", process.env.OPENAI_API_VERSION);

    const response = await client.chat.completions.create({
        model: process.env.AZURE_OPENAI_DEPLOYMENT_NAME!,
        messages: [
            { role: 'system', content: Course_config_prompt },
            { role: 'user', content: 'Course Topic is ' + userInput }
        ]
    });

    const rawResult = response.choices[0].message?.content || '';
    const cleaned = rawResult.replace(/```json\n?|\n?```/g, '').trim();
    const JSONResult = JSON.parse(cleaned);

    const courseResult = await db.insert(coursesTable).values({
        courseId: courseId,
        coursesName: JSONResult.courseName,
        userInput: userInput,
        type: type,
        courseLayout: JSONResult,
        userId: user?.primaryEmailAddress?.emailAddress || ''
    }).returning();

    return NextResponse.json(courseResult[0]);
}