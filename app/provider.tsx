"use client"


import React, { useEffect } from "react";
import axios from "axios";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useState } from "react";
import Header from "./_components/Header";

function Provider({ children }: { children: React.ReactNode }) {

    const [UserDetail, setUserDetail] = useState(null);

    useEffect(() => {
        CreateNewUser();
    }, [])

    const CreateNewUser = async () => {
        // User API call to Create a new user
        const result = await axios.post('/api/user', {});
        console.log(result.data);
        setUserDetail(result?.data);
    }

    return (
        <div>
            <UserDetailContext.Provider value={{ UserDetail, setUserDetail }}>
                <div className="max-w-7xl mx-auto">
                    <Header />
                    {children}
                </div>
            </UserDetailContext.Provider>
        </div>
    )
}

export default Provider