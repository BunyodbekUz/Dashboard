import { FaEdit, FaInbox, FaShippingFast, FaTextHeight } from "react-icons/fa";

const initialState = {
  task: [
    {
      title: "Arizalar",
      text: "Yetib kelgan arizalarni kuzatishingiz..",
      icon: <FaTextHeight />,   // ✅ Component sifatida
      to: "/"
    },
    {
      title: "Yetkazilgan",
      text: "Yetib kelgan mahsulotlar",
      icon: <FaInbox />,   // ✅ Component sifatida
      to: "/yetkazilganlar"
    },
    {
      title: "Biz haqimizda",
      text: "Biz haqimizdagi ma'lumotlar..",
      icon: <FaShippingFast />,   // ✅ Component sifatida
      to: "/abaout"
    },
    {
      title: "Foydalanuvchilar",
      text: "Rollarni biriktirishingiz mumkin",
      icon: <FaEdit />,   // ✅ Component sifatida
      to: "/foydalanuvchilar"
    }
  ]
};

export default initialState;
