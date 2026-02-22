import Image from "next/image";
import Card from "./Card";

import { getWindData } from "@/lib/weather-info";

const WindComponent = async ({ lat, lon }) => {
    const data = await getWindData(lat, lon);
    
    if (!data) {
        return (
            <Card>
                <h6 className="feature-name">Wind</h6>
                <div className="feature-main">
                    <p className="text-white">Unable to load wind data</p>
                </div>
            </Card>
        );
    }
    
    const { speed, deg } = data;

    return (
        <Card>
            <h6 className="feature-name">Wind</h6>
            <div className="feature-main">
                <Image
                    className="max-w-20"
                    src="/icon_wind.png"
                    alt="rain icon"
                    width={80}
                    height={80}
                />
                <h3 className="feature-title">{speed} meter/sec</h3>
                <span className="feature-name">{deg} degrees</span>
            </div>
        </Card>
    );
};

export default WindComponent;
