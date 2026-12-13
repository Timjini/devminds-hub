import Image from "next/image";
import NeumorphButton from "./neumorph-button";

interface CardData {
  id: string;
  title: string;
  description: string;
  url: string;
  img: string;
  tag: string;
  index?: number;
  target?: string;
}

const ActionCard: React.FC<CardData> = ({
  id,
  title,
  description,
  url,
  img,
  tag,
  target,
  index = 1,
}) => {
  const displayNum = (index + 1).toString().padStart(2, "0");

  return (
    <div
      key={id}
      className="group relative bg-stone-50 dark:bg-stone-950 border dark:border-stone-800 rounded-4xl overflow-hidden transition-all duration-500 hover:border-brand-primary hover:shadow-[0_20px_50px_rgba(185,28,28,0.2)]"
    >
      {/* Ghost Number Decoration */}
      <div className="absolute top-4 right-6 font-aldrich text-7xl dark:text-stone-900 font-black select-none pointer-events-none group-hover:text-brand-primary transition-colors">
        {displayNum}
      </div>

      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={img}
          alt={title}
          className="object-cover w-full h-full object-top transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          width={600}
          height={450}
        />
        <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="absolute top-4 left-4">
          <div className="bg-brand-primary text-white font-aldrich px-3 py-1 text-[10px] uppercase tracking-[0.2em] skew-x-[-12deg] font-bold">
            {tag}
          </div>
        </div>
      </div>

      <div className="p-8 relative z-10">
        <h5 className="mb-4 font-aldrich text-2xl font-black tracking-tighter dark:text-white uppercase group-hover:text-red-500 transition-colors h-24">
          {title}
        </h5>

        <p className="mb-8 font-sans text-stone-400 text-sm leading-relaxed min-h-18">
          {description.length > 120
            ? `${description.slice(0, 120)}...`
            : description}
        </p>

        <div className="pt-2">
          <div className="transform transition-transform group-hover:translate-x-2">
            <NeumorphButton
              title={"Explore Section"}
              url={url}
              target={target}
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-1 bg-brand-primary w-0 group-hover:w-full transition-all duration-700" />
    </div>
  );
};

export default ActionCard;