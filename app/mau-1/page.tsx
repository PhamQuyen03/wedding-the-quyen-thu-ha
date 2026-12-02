import type { Metadata } from "next";
import WeddingCard from "@/components/WeddingCard";

export const metadata: Metadata = {
  title: "Thư mời cưới Thế Quyền ♥ Thu Hà",
  description:
    "Thiệp cưới online của Phạm Thế Quyền ♥ Phạm Thu Hà nơi gửi gắm lời mời trân trọng và câu chuyện tình yêu đong đầy ý nghĩa.",
};

export default function Mau1Page() {
  return <WeddingCard />;
}
