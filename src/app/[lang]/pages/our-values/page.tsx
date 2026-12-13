import PageHeader from "@/app/components/common/page-header";
import {
  CheckCircle2,
  HeartPulse,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";

const Page = () => {
  const commitments = [
    {
      id: "01",
      title: "Learning, Effort & Growth",
      value: "Show up with purpose and improve through effort and curiosity.",
      icon: <CheckCircle2 className="w-6 h-6" />,
      behaviors: [
        "Arrive on time, prepared and ready (kit on, phones away)",
        "Give consistent effort, even when sessions get tough",
        "Try new skills without fear of mistakes",
        "Focus on technique over just winning",
        "Set one small goal and reflect on your progress",
      ],
    },
    {
      id: "02",
      title: "Respect",
      value: "Treat people and training areas with care.",
      icon: <Users className="w-6 h-6" />,
      behaviors: [
        "Listen when coaches or peers are speaking",
        "Use positive, encouraging language",
        "Look after equipment and leave areas tidy",
      ],
    },
    {
      id: "03",
      title: "Communication",
      value: "Speak honestly and with respect; listen actively.",
      icon: <MessageSquare className="w-6 h-6" />,
      behaviors: [
        "Ask questions when you are unsure",
        "Tell a coach if you are hurt, tired, or overwhelmed",
        "Share ideas and feedback respectfully",
      ],
    },
    {
      id: "04",
      title: "Self-Control",
      value: "Manage your emotions and your actions.",
      icon: <ShieldCheck className="w-6 h-6" />,
      behaviors: [
        "Stay calm when frustrated or challenged",
        "Use mistakes as a chance to learn, not give up",
        "Be safe with how you move and how you speak",
      ],
    },
    {
      id: "05",
      title: "Wellbeing & Responsibility",
      value: "Care for body and mind, and own your choices.",
      icon: <HeartPulse className="w-6 h-6" />,
      behaviors: [
        "Warm up properly, hydrate, and rest when needed",
        "Speak up about pain, injury, or concerns",
        "Admit mistakes and take responsibility",
        "Follow instructions the first time",
      ],
    },
  ];

  return (
    <section className="min-h-screen pt-32 pb-6 px-2">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <PageHeader
          badge="The Athlete Standard"
          title="Our Five Commitments"
          description="These commitments help us train safely, improve together, and enjoy the process of becoming elite."
        />

        {/* Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div
              key={index}
              className={` border dark:bg-stone-900 dark:border-stone-200 p-8 rounded-3xl shadow-sm transition-all hover:shadow-md flex flex-col ${
                item.id === "01"
                  ? "lg:col-span-2 dark:bg-stone-900  border-none"
                  : ""
              }`}
            >
              <div className="flex text-gray-900 justify-between items-start mb-6">
                <div
                  className={`${
                    item.id === "01"
                      ? "bg-stone-100"
                      : "bg-stone-100 text-stone-900"
                  } p-3 rounded-xl`}
                >
                  {item.icon}
                </div>
                <span
                  className={`font-aldrich text-3xl font-black ${
                    item.id === "01" ? "text-stone-700/50" : "dark:text-stone-100"
                  }`}
                >
                  {item.id}
                </span>
              </div>

              <h3
                className={`font-aldrich text-2xl font-black uppercase tracking-tight mb-2 ${
                  item.id === "01" ? "dark:text-white" : "dark:text-stone-200"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-sm font-medium mb-6 ${
                  item.id === "01" ? "text-red-400" : "text-brand-primary"
                }`}
              >
                {item.value}
              </p>

              <ul className="space-y-3 mt-auto">
                {item.behaviors.map((behavior, i) => (
                  <li key={i} className="flex gap-3 items-start group">
                    <div
                      className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                        item.id === "01" ? "bg-stone-900" : "bg-stone-300"
                      }`}
                    />
                    <p
                      className={`text-sm leading-tight ${
                        item.id === "01" ? "dark:text-stone-100" : "dark:text-stone-200"
                      }`}
                    >
                      {behavior}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Call to Action Box */}
          <div className="bg-brand-primary p-8 rounded-3xl flex flex-col justify-center items-center text-center text-white lg:col-span-1">
            <h4 className="font-aldrich text-xl font-black uppercase mb-2">
              Ownership
            </h4>
            <p className="text-red-100 text-sm italic">
            &quot;Integrity is doing the right thing, even when no one is
              watching.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;