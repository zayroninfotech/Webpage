import { Link } from "react-router-dom";
import { solutions } from "@/data/site";
import { SolarPanelIcon } from "./SunPanel";
import { Wind, Layers3, BatteryCharging, ArrowUpRight } from "lucide-react";
export const symbols = [SolarPanelIcon, Wind, Layers3, BatteryCharging];
export const names = [
  "Solar power",
  "Wind power",
  "Hybrid energy",
  "Optional storage",
];
const descriptions = [
  "Utility-scale generation",
  "Helical wind turbines",
  "Combined power systems",
  "Battery concept",
];
export function CapabilityStrip() {
  return (
    <div className="cap-strip">
      <div className="wrap">
        {solutions.map(([id], i) => {
          const Icon = symbols[i];
          return (
            <Link to={"/solutions/" + id} key={id}>
              <Icon />
              <span className="cap-copy">
                <strong>{names[i]}</strong>
                <small>{descriptions[i]}</small>
              </span>
              <ArrowUpRight />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
