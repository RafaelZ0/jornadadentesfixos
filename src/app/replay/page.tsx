import { redirect } from "next/navigation";
import { natal } from "@/config/evento";

export default function ReplayPage() {
  redirect(natal.canalYoutube);
}
