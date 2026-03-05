
"use client"
import React, { useEffect, useState } from 'react'
import CourseInfoCard from './_components/CourseInfoCard'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { Course } from '@/type/CourseType'
import CourseChapters from './_components/CourseChapters'
import { toast } from 'sonner'


function CoursePreview() {

    const { courseId } = useParams();
    const [courseDetail, setCourseDetail] = useState<Course>()
    useEffect(() => {
        courseId && GetCourseDetail();
    }, [courseId])

    const GetCourseDetail = async () => {
        const loadingToast = toast.loading("Fetching Course Details...");
        const result = await axios.get('/api/course?courseId=' + courseId);
        console.log(result.data);
        setCourseDetail(result.data);
        toast.success("Course Deatails Fetched Succesfully!", { id: loadingToast });
        if (result?.data?.chapterContentSlides?.length === 0) {
            GenerateVideoContent(result?.data);
        }
    }

    const GenerateVideoContent = async (course: Course) => {
        for (let i = 0; i < course?.courseLayout?.chapters?.length; i++) {


            const toastLoading = toast.loading(`Generating Video Content for Chapter...${i + 1}`);
            const result = await axios.post('/api/generate-video-content', {
                chapter: course?.courseLayout?.chapters[0],
                courseId: course?.courseId
            });
            console.log(JSON.stringify(result.data));
            toast.success(`Video Content Generated For Chapter ${i + 1}`, { id: toastLoading });
        }
    }


    return (
        <div className='flex flex-col items-center'>
            <CourseInfoCard course={courseDetail} />
            <CourseChapters course={courseDetail} />
        </div>
    )
}

export default CoursePreview
