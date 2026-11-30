import { redirect } from "next/navigation";
import { CONFIG_ITEMS } from "@/lib/configurations";

export default function Page() {
  redirect(`/configurations/${CONFIG_ITEMS[0].slug}`);
}
