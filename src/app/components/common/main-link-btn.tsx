import { ILinkButton } from "@/app/types/common";
import Link from "next/link";

export default function MainLinkBtn(buttonInfo: ILinkButton) {
  return (
    <Link className="redBrightBtn bg-brand-primary text-white" href={buttonInfo.url}>
      <span className="font-bold text-lg">{buttonInfo.title}</span>
    </Link>
  );
}