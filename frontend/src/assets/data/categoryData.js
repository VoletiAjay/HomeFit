import {
  Wrench,
  HeartPulse,
  Dumbbell,
  Sofa,
  Shield,
  Truck,
  PartyPopper,
  GraduationCap,
} from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Home Maintenance",
    description: "Electrician, Plumbing, Cleaning & Repairs",
    icon: Wrench,
    services: 18,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 2,
    title: "Healthcare",
    description: "Doctors, Nurses & Medical Care",
    icon: HeartPulse,
    services: 10,
    color: "bg-red-100 text-red-600",
  },
  {
    id: 3,
    title: "Fitness",
    description: "Gym Trainers, Yoga & Dieticians",
    icon: Dumbbell,
    services: 12,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 4,
    title: "Interior Design",
    description: "Architecture & Home Design",
    icon: Sofa,
    services: 8,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 5,
    title: "Security",
    description: "CCTV & Smart Home Security",
    icon: Shield,
    services: 6,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 6,
    title: "Moving",
    description: "Packers & Movers",
    icon: Truck,
    services: 5,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 7,
    title: "Events",
    description: "Decoration, Photography & Catering",
    icon: PartyPopper,
    services: 14,
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 8,
    title: "Education",
    description: "Tutors & Skill Development",
    icon: GraduationCap,
    services: 9,
    color: "bg-indigo-100 text-indigo-600",
  },
];

export default categories;