import { GreetingCard } from "@/components/dashboard/GreetingCard";
import { AulasList } from "@/components/dashboard/AulasList";
import { Carousel } from "@/components/dashboard/Carousel";
import { ReservaArmario } from "@/components/dashboard/ReservaArmario";
import { AtalhoMercado } from "@/components/dashboard/AtalhoMercado";

export default function DashboardPage() {
  return (
    <div className="grid gap-5">
      <GreetingCard />
      <AtalhoMercado />
      <AulasList />
      <Carousel />
      <ReservaArmario />
    </div>
  );
}
