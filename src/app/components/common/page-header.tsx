import React from "react";

interface PageHeaderProps {
  /** The small text above the main title (e.g., "Inquiries & Booking") */
  badge: string;
  /** The main heading text */
  title: string;
  /** The word within the title you want to highlight in Red (optional) */
  highlightWord?: string;
  /** The description text underneath */
  description: string;
  /** Optional class for the container */
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  highlightWord,
  description,
  className = "",
}) => {
  // If a highlightWord is provided, split the title and wrap the word in red
  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) return title;

    const parts = title.split(new RegExp(`(${highlightWord})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === highlightWord.toLowerCase() ? (
        <span key={i} className="text-brand-primary">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  return (
    <div
      className={`mb-8 md:mb-16 border-l-8 border-brand-primary pl-8 ${className}`}
    >
      {/* Badge/Kicker */}
      <span className="font-aldrich text-brand-primary text-xs font-bold uppercase tracking-[0.5em] block mb-2">
        {badge}
      </span>

      {/* Main Heading */}
      <h1 className="font-display text-brand-secondary dark:text-white font-aldrich text-4xl md:text-7xl  uppercase tracking-tighter mb-4 leading-[0.9]">
        {renderTitle()}
      </h1>

      {/* Description */}
      <p className="text-stone-500 dark:text-stone-50 font-sans text-md max-w-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default PageHeader;