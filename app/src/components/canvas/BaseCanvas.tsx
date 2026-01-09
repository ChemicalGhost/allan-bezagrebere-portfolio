import { Canvas } from "@react-three/fiber";
import Lighting from "./Lighting";
import SampleBox from "./SampleBox";
import CameraSetup from "./CameraSetup";

const BaseCanvas = () => {
    return (

        <div className="h-screen w-screen z-0">
            <Canvas>
                <Lighting />
                <SampleBox />
                <CameraSetup />
            </Canvas>
        </div>
    )
}
export default BaseCanvas;