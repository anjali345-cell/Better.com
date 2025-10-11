import React from 'react'
import HoverVideoPlayer from "@/components/ui/hover-video-player";

import Image from "next/image";
import image3 from "../../../public/image3.webp"; // Ensure the image is in the public folder or adjust the path accordingly
import { HoverVideoPlayerControls } from '@/components/ui/hover-video-player';
// import HoverVideoPlayer


export default function Popover() {
    return (
        <HoverVideoPlayer               
            videoSrc="https://www.youtube.com/embed/pKy7cNtaJ0c?start=5"
            thumbnailSrc={<Image src={image3} />}
        />
    )
}
