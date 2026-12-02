import { MapPin, Phone, Mail, Clock } from "lucide-react";
import heroBg from "../../assets/images/hero/hero.jpg"; // swap for your contact image

export const contactHeroContent = {
  eyebrow: "Reach Us",
  title: [{ words: ["Let's", "Build"] }, { words: ["Together."], accent: true }],
  text: "Whether you're planning a new infrastructure project, need a consultation, or want to collaborate — our team is just a message away.",
  bg: heroBg,
};

export const contactInfo = [
  {
    id: "office",
    icon: MapPin,
    label: "Head Office",
    lines: ["Milimani, opposite ACK Church, off Omolo Agar Road, Kisumu, Kenya"],
  },
  {
    id: "phone",
    icon: Phone,
    label: "Phone",
    type: "tel",
    lines: ["+254 119 688 688", "+254 111 404 648"],
  },
  {
    id: "email",
    icon: Mail,
    label: "Email",
    type: "mail",
    lines: ["civilscopeng@gmail.com", "civilscopengtech@gmail.com"],
  },
  {
    id: "hours",
    icon: Clock,
    label: "Working Hours",
    lines: ["Mon – Fri: 8:00 AM – 5:00 PM EAT", "Saturday: 9:00 AM – 1:00 PM EAT"],
  },
];