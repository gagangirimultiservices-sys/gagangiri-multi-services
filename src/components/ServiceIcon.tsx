import {
  Award,
  Building2,
  Car,
  FileCheck,
  FileText,
  Fingerprint,
  HeartPulse,
  Landmark,
  Plane,
  ScrollText,
  Shield,
  Stamp,
  Store,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/constants";

const iconMap: Record<ServiceIconKey, LucideIcon> = {
  passport: Plane,
  pan: Fingerprint,
  certificate: Award,
  shop: Store,
  business: Building2,
  food: UtensilsCrossed,
  institution: FileText,
  signature: Stamp,
  marriage: HeartPulse,
  legal: ScrollText,
  gazette: FileCheck,
  police: Shield,
  driving: Car,
  rto: Car,
  insurance: Shield,
  tax: Landmark,
  flight: Plane,
  electricity: Zap,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden />;
}
