import { useNavigate } from "react-router-dom";
import { Activity, Baby, Cable, Footprints, Infinity as InfinityIcon, Route, Target, Waves } from "lucide-react";
import ExpandingCards from "@/components/ui/ExpandingCards";
import { activities, activityTag } from "@/data/activities";

// One line on what each activity is, and an icon for it (home page expanding cards).
const DETAILS = {
  "Slack Line": { icon: Footprints, text: "Walk a narrow strap strung between two trees – a test of balance and focus." },
  "Burma Loop": { icon: InfinityIcon, text: "Make your way through a chain of hanging rope loops, high above the ground." },
  "Water Zorbing Ball": { icon: Waves, text: "Roll, run and tumble across the water inside a giant transparent ball." },
  "Burma Bridge": { icon: Route, text: "Cross a swaying rope bridge, holding the side ropes as you step along." },
  "Zig Zag Walk": { icon: Activity, text: "Step across a zig-zagging rope course that changes direction at every turn." },
  "Zip Line": { icon: Cable, text: "Glide along a cable across the grounds, safely harnessed from start to finish." },
  "Kids Play Area": { icon: Baby, text: "A dedicated play area where children can climb, slide and play safely." },
  "Target Shooting": { icon: Target, text: "Take aim at the targets – a fun test of a steady hand and a sharp eye." },
};

const ADVENTURE_PATH = "/adventure-resort-in-Bangalore";

/** Home page activities as expanding cards (the first `limit` activities). */
export default function ActivitiesExpanding({ limit = 8 }) {
  const navigate = useNavigate();
  const items = activities.slice(0, limit).map((a) => {
    const d = DETAILS[a.title];
    const Icon = d?.icon ?? Activity;
    return {
      id: a.title,
      title: a.title,
      kicker: activityTag(a.title),
      description: d?.text ?? "One of the adventure activities at Amegundi Resort.",
      imgSrc: a.image,
      icon: <Icon size={24} aria-hidden="true" />,
      linkHref: ADVENTURE_PATH,
    };
  });

  return <ExpandingCards items={items} defaultActiveIndex={0} autoplay={3000} ctaLabel="View more" onNavigate={(href) => navigate(href)} className="amg-expanding" />;
}
