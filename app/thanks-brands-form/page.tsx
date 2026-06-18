import { SuccessHero } from "@/components/sections/SuccessHero";

export const metadata = { title: "Cảm ơn bạn" };

export default function ThanksBrandsPage() {
  return (
    <SuccessHero
      title="Chúng tôi đã nhận được yêu cầu của bạn thành công!"
      message="Đội ngũ Phát triển Kinh doanh của chúng tôi sẽ sớm liên hệ với bạn. Cảm ơn bạn đã cân nhắc hợp tác với UPPOW!"
    />
  );
}
