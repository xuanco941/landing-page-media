import { SuccessHero } from "@/components/sections/SuccessHero";

export const metadata = { title: "Cảm ơn bạn" };

export default function ThanksCreatorsPage() {
  return (
    <SuccessHero
      title="Cảm ơn bạn đã gửi yêu cầu hợp tác!"
      message="Chúng tôi đã nhận được yêu cầu của bạn. Đội ngũ của chúng tôi sẽ xem xét và nếu phù hợp, chúng tôi sẽ liên hệ lại. Cảm ơn bạn đã quan tâm đến việc hợp tác với chúng tôi!"
    />
  );
}
