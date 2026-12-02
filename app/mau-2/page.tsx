import type { Metadata } from "next";
import WeddingCardPink from "@/components/WeddingCardPink";

export const metadata: Metadata = {
  title: "Thư mời cưới Thu Hà ♥ Thế Quyền",
  description:
    "Thiệp cưới online của Phạm Thu Hà ♥ Phạm Thế Quyền nơi gửi gắm lời mời trân trọng và câu chuyện tình yêu đong đầy ý nghĩa.",
};

export default function Mau2Page() {
  return <WeddingCardPink />;
}
