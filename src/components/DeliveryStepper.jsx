import { Check, Navigation, Package, Truck, Flag, User } from "lucide-react";
import "./DeliveryStepper.css";

const STAGES = [
  { key: "accepted", label: "Accepted", icon: Check },
  { key: "enroute", label: "En Route to\nPickup", icon: Navigation },
  { key: "atpickup", label: "At Pickup", icon: Package },
  { key: "delivering", label: "Delivering", icon: Truck },
  { key: "atcustomer", label: "At Customer", icon: User },
  { key: "delivered", label: "Delivered", icon: Flag },
];

export default function DeliveryStepper({ currentStage }) {
  const currentIndex = STAGES.findIndex((s) => s.key === currentStage);

  return (
    <div className="stepper">
      {STAGES.map((stage, idx) => {
        const Icon = stage.icon;
        const isDone = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        const isFuture = idx > currentIndex;

        return (
          <div className="stepper__item" key={stage.key}>
            <div
              className={
                "stepper__dot" +
                (isDone ? " stepper__dot--done" : "") +
                (isCurrent ? " stepper__dot--current" : "") +
                (isFuture ? " stepper__dot--future" : "")
              }
            >
              <Icon size={16} strokeWidth={2.5} />
            </div>
            <span
              className={
                "stepper__label" +
                (isDone ? " stepper__label--done" : "") +
                (isCurrent ? " stepper__label--current" : "")
              }
            >
              {stage.label}
            </span>
            {idx < STAGES.length - 1 && (
              <span
                className={
                  "stepper__line" + (idx < currentIndex ? " stepper__line--done" : "")
                }
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
