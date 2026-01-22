import React from "react";
import { Button } from "../ui/button";
import Rome from "../../assets/rome.mp4";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        src={Rome}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 text-center">
        <div className="px-6 max-w-5xl">
          <h1 className="text-[50px] font-extrabold text-white">
            <span className="text-[#FF6500]">
              Discover Your Next Adventure with AI:
            </span>{" "}
            Personalized Itineraries at Your Fingertips
          </h1>

          <p className="mt-4 text-xl text-gray-200">
            Your personal trip planner and travel curator, creating custom
            itineraries tailored to your interests and budget.
          </p>

          <Link to={"/create-trip"}>
            <Button size="lg" className="mt-6">
              Get Started, It’s Free
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
