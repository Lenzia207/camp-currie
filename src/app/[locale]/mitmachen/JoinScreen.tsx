import { log } from "console";
import { JoinPageData } from "./types/join-types";
import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";

interface JoinScreenProps {
  data: JoinPageData;
  locale: string;
}
export default function JoinScreen({ data, locale }: JoinScreenProps) {

  log("JoinScreen data subtitle:", data.title);
  return (
    <div>
      <div className="flex flex-col items-center">
        <HeaderBanner title={data.title} subTitle={data.subTitle} imageUrl=""/>
      </div>
    </div>
  );
}
