import { DcpaStories } from "@/app/data/temp";
import PageHeader from "../common/page-header";
import StoriesPlayer from "./story-player";

const HeroSection = () => {
  return (
    <section className="min-h-screen pt-32 pb-6 px-2">
      <div className="max-w-5xl mx-auto mt-8">
        <PageHeader
          badge="The Academy"
          title="Dwain Chambers Performance Academy"
          description="Sprinting has been a part of Dwain’s life for more than three decades. With all this experience, he has reached a point where he wants to pass his wisdom onto the next generation of future sports stars. Dwain and his team of qualified professionals will deliver all the key fundamentals on how to run in the correct way, therefore enabling those who attend the Academy, the ability to perform to their highest level."
        />
        <div className="lg:col-span-5 w-full flex justify-center items-center">
          <div className="relative w-full h-137.5 sm:h-155 lg:h-170 rounded-2xl overflow-hidden border border-brand-primary/40 shadow-2xl ">
            <StoriesPlayer
              stories={DcpaStories}
              containerClass="relative h-full w-full overflow-hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;