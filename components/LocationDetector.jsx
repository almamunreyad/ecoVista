'use client'

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react"
import Image from "next/image";

const LocationDetector = () => {
    const [loading, setLoading] = useState(false);
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const router = useRouter();

    useEffect(() => {
        setLoading(true);

        const params = new URLSearchParams(searchParams);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                params.set("latitude", position.coords.latitude);
                params.set("longitude", position.coords.longitude);
                router.push(pathName + "?" + params.toString());
                setLoading(false);

                router.push(`/current?${params.toString()}`)
            });
        }
    }, [pathName, searchParams])


    return (
        <div className="flex flex-col justify-center items-center h-screen bg-slate-700 text-white">
            {
                loading && (
                    <>
                        <Image src="/network.gif" width={500} height={500} className="border rounded-md my-4" />
                        <p className="text-3xl font-semibold">Detecting Location...</p>
                    </>
                )
            }
        </div>
    )
}

export default LocationDetector
