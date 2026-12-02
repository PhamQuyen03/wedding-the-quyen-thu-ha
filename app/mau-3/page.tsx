import type { Metadata } from "next";
import WeddingCardTraditional from "@/components/WeddingCardTraditional";

export const metadata: Metadata = {
  title: "Thư mời cưới Thế Quyền ♥ Thu Hà",
  description:
    "Thiệp cưới online của Phạm Thế Quyền ♥ Phạm Thu Hà nơi gửi gắm lời mời trân trọng và câu chuyện tình yêu đong đầy ý nghĩa.",
};

export default function Mau3Page() {
  return <WeddingCardTraditional />;
}
