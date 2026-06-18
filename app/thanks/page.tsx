import { SuccessHero } from "@/components/sections/SuccessHero";

export const metadata = { title: "Cảm ơn bạn" };

export default function ThanksPage() {
  return (
    <SuccessHero
      title="Cảm ơn bạn đã gửi yêu cầu"
      message="Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất."
    />
  );
}
