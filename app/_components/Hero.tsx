'use client'

import React, { useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { toast } from 'sonner'



//For Search bar
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupTextarea,
} from "@/components/ui/input-group"
//For Dropdown Sellect
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { QUICK_VIDEO_SUGGESTIONS } from '@/data/constant'
import axios from 'axios'
import { SignInButton, useUser } from '@clerk/nextjs'
import { useRouter } from "next/navigation";

function Hero() {

    const [userInput, setUserInput] = useState('');
    const [type, setType] = useState('full-course');
    const [loading, setLoading] = useState(false);

    const { user } = useUser();
    const router = useRouter();

    const GenerateCourseLayout = async () => {
        const toastId = toast.loading('Generating your course layout...')
        const courseId = await crypto.randomUUID();
        try {
            setLoading(true)
            const result = await axios.post('/api/generate-course-layout', {
                userInput,
                type,
                courseId: courseId
            });
            console.log(result.data);
            setLoading(false);
            toast.success('Course Layout Gnerated Successfully!',
                { id: toastId });

            //navigating to course pages
            router.push("/course/" + courseId);

        }
        catch (e) {
            setLoading(false);
            toast.error('Something went wrong. Please try again.', { id: toastId })
        }
    }

    return (
        <div className='flex items-center flex-col mt-20'>
            <div>
                <h2 className='text-4xl font-bold'>Master any topic with <span className='text-primary'>AI Video</span> Courses</h2>
                <p className='text-center text-gray-500 mt-3 text-xl'>AI powered topic built into lessons that actually flow</p>
            </div>
            <div className="grid w-full max-w-xl mt-5 gap-6 bg-white z-10">
                <InputGroup>
                    <InputGroupTextarea
                        data-slot="input-group-control"
                        className="flex field-sizing-content 
                        min-h-24 w-full resize-none rounded-xl 
                        bg-white px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
                        placeholder="Autoresize textarea..."
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                    />
                    <InputGroupAddon align="block-end">
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="full-course" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="full-course">Full Course</SelectItem>
                                    <SelectItem value="quick-explain-video">Quick Explain Video</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        {user ?
                            <InputGroupButton className="ml-auto" size="icon-sm" variant="default"
                                onClick={GenerateCourseLayout}
                                disabled={loading}>
                                {loading ? <Loader2 className='animaate-spin' /> : <Send />}
                            </InputGroupButton>
                            : <SignInButton mode='modal'>
                                <InputGroupButton className="ml-auto" size="icon-sm" variant="default">
                                    <Send />
                                </InputGroupButton>
                            </SignInButton>}
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div className='flex gap-5 mt-5 max-w-3xl flex-wrap justify-center z-10'>
                {QUICK_VIDEO_SUGGESTIONS.map((suggestion, index) => (
                    <h2 key={index} onClick={() => setUserInput(suggestion?.prompt)} className='border rounded-2xl cursor-pointer px-2 p-1 text-sm bg-white'>{suggestion.title}</h2>

                ))}
            </div>
        </div>



    )
}

export default Hero

