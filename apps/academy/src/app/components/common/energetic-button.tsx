import Link from "next/link";

interface EnergeticButtonProps {
  title: string;
  url: string;
  customerCss?: string;
}

const EnergeticButton = ({ url, title, customerCss }: EnergeticButtonProps) => {
  return (
    <Link
      className={`${customerCss ? customerCss : 'w-full bg-brand-primary text-white font-aldrich font-black uppercase tracking-[0.2em] py-6 flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-lg shadow-red-700/20 px-8'}`}
      href={url}
    >
      {" "}
      {title}{" "}
    </Link>
  );
};

export default EnergeticButton;