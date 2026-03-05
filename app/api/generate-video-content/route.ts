import { client } from "@/config/openai";
import { NextRequest, NextResponse } from "next/server";
import { GENERATE_VIDEO_CONTENT_PROMPT } from "@/data/Prompt"
import { VideoSilesDummy } from "@/data/Dummy";
import axios from "axios";
import { Languages, Slice } from "lucide-react";
import { BlobServiceClient } from "@azure/storage-blob";
import Replicate from "replicate";
import { chapterContentSlides } from "@/config/schema";
import { db } from "@/config/db"; // add this line

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_KEY || "",
});

export async function POST(req: NextRequest) {
    const { chapter, courseId } = await req.json();

    //Gnerate JSOn Schema video content
    const response = await client.chat.completions.create({
        model: process.env.AZURE_OPENAI_DEPLOYMENT_NAME!,
        messages: [
            { role: 'system', content: GENERATE_VIDEO_CONTENT_PROMPT },
            { role: 'user', content: 'Chapter Detail Is' + JSON.stringify(chapter) }
        ]
    });

    const AiResult = response.choices[0].message?.content;
    const VideoContentJson = JSON.parse(AiResult?.replace('```json', '').replace('```', '') || '[]');


    //Audio file generations using TTS Narrations
    // const VideoContentJson = VideoSilesDummy;
    let audioFileUrls: string[] = [""];
    for (let i = 0; i < VideoContentJson?.length; i++) {
        if (i > 0) break;
        const narration = VideoContentJson[i].narration.fullText;
        const fonadaResult = await axios.post("https://api.fonada.ai/tts/generate-audio-large", {
            input: narration,
            voice: "Tara",
            Languages: 'English'
        },
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${process.env.FONADALAB_API_KEY}`
                },
                responseType: 'arraybuffer',
                timeout: 120000
            });
        const audioBuffer = Buffer.from(fonadaResult.data)
        console.log(audioBuffer);
        const audioUrl = await SaveAudioToStorage(audioBuffer, VideoContentJson[i]?.audioFileName);
        console.log(audioUrl);
        audioFileUrls.push(audioUrl);
    }

    //generate  captions for audio
    let captionsArray: any[] = [];
    for (let i = 0; i < audioFileUrls.length; i++) {
        const captions = await GenerateCaptions(audioFileUrls[i]);
        console.log(captions)
        captionsArray.push(captions);
    }


    //saving to database
    VideoContentJson.forEach(async (Slide: any, index: number) => {
        //@ts-ignore
        const result = await db.insert(chapterContentSlides).values({
            chapterId: chapter.chapterId,
            courseId: courseId,
            slideIndex: VideoContentJson[index].slideIndex,
            slideId: VideoContentJson[index].slideId,
            audioFileName: VideoContentJson[index].audioFileName,
            narration: VideoContentJson[index].narration,
            revelData: VideoContentJson[index].revealData,
            html: VideoContentJson[index].html,
            audioFileUrl: audioFileUrls[index],
            caption: captionsArray[index] ?? {}
        }).returning();
        console.log(result);
    })

    //return response
    return NextResponse.json({ ...VideoContentJson, audioFileUrls, captionsArray });
}


const SaveAudioToStorage = async (audioBuffer: Buffer, fileName: string) => {
    //implementing cloud storage logic
    const blobService = BlobServiceClient.fromConnectionString(process.env.AZURE_STORAGE_CONNECTION_STRING || "");
    const container = blobService.getContainerClient(process.env.AZURE_STORAGE_CONNECTION_NAME || "");

    const blobName = `${fileName}.mp3`;
    const blockBlob = container.getBlockBlobClient(blobName);

    await blockBlob.uploadData(audioBuffer, {
        blobHTTPHeaders: {
            blobContentType: 'audio/mpeg',
            blobCacheControl: 'public, max-age=31536000, immutable'
        }
    })
    //returning url
    const publicBase = process.env.AZURE_STORAGE_PUBLIC_BASE_URL || "";
    const url = publicBase ?
        publicBase + "/" + container.containerName + "/" + blobName :
        blockBlob?.url;
    return url;

}

const GenerateCaptions = async (audioUrl: string) => {
    if (!audioUrl) return {};

    try {
        const input = { audio: audioUrl, batch_size: 64 };
        const output = await replicate.run(
            "vaibhavs10/incredibly-fast-whisper:3ab86df6c8f54c11309d4d1f930ac292bad43ace52d10c80d87eb258b3c9f79c",
            { input }
        );
        return output;
    } catch (error: any) {
        console.warn('Caption generation skipped (Replicate error):', error?.message);
        return {}; // don't crash the whole route
    }
}