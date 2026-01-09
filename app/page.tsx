"use client"
import BaseCanvas from "./src/components/canvas/BaseCanvas";
import NavigationDock from "./src/components/dom/NavigationDock";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50 font-sans dark:bg-white 
    bg-gradient-to-b from-green-100 to-black-500">

      <div className=" min-h-screen w-full absolute text-black z-1">
        <NavigationDock />
      </div>
      <div className=" min-h-screen w-full absolute text-black z-0">
        <BaseCanvas />
      </div>
    </div>
  );
}
