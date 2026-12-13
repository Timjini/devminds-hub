"use client";
import PageHeader from "@/app/components/common/page-header";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const baseUrl = "https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/coaches/";
const getCoachData = (slug: string) => {
  const coaches = [
    {
      url: "dwain-chambers",
      full_name: "Dwain Chambers",
      image: "coach-Dwain-Chambers.jpg",
      description: `
        <p>Inspired by a last-place finish in a running race as a teenager, Dwain set a goal, dedicated himself to training, and ultimately became the fastest British teenage sprinter in history.</p>
        <p>In his 30-year career, Dwain has competed at the highest echelons of sport, achieving significant success at the British, European, and World Championships, as well as representing his country on the Olympic stage.</p>
      `,
      specialism:
        "Elite sprinting performance and championship-level race preparation honed across a 30-year international and Olympic career.",
    },
    {
      url: "ian-turner",
      full_name: "Ian Turner",
      image: "coach-Ian-Turner.jpg",
      description: `
        <p>I have been coaching young people for over 20 years. I am a founder of the Junior section of Trent Park Running Club and more recently as a qualified Assistant Coach I have been training young sprinters with the Enfield and Haringey Athletics Club with considerable success.</p>
        <p>I can bring to DCPA my experience as a master's athlete, and I use my own experience to realise my coaching passion. I am a great believer in the early development of good technique to help maximise performance and minimise injuries.</p>
      `,
      specialism:
        "Youth sprint coaching focused on early technical development to maximize performance and prevent injuries.",
    },
    {
      url: "kevel-dobbs-niles",
      full_name: "Kevel Dobbs Niles",
      image: "coach-Kevel-Dobbs-Niles.jpg",
      description: `
        <p>I am a regional and national level competitive athlete. I previously studied at Barnet Southgate Academy where I obtained a BTEC Level 1 Health and Fitness and BTEC Level 2 Sport and BTEC Level 1 Coaching Assistant qualification.</p>
        <p>I love working at DCPA because I have benefited from excellent coaching during my athletic development, and I want to share my experience with the young athletes.</p>
        <p>Young people within the intermediate group will be of a level where they are considering the career path of a sports person whilst managing school commitments. As I have experience here, I take pride in assisting and mentoring young people at this stage of the development.</p>
      `,
      specialism:
        "Mentoring intermediate youth athletes as they balance academic commitments with progressing toward a competitive sports career.",
    },
    {
      url: "laylla-eleni-cassidy-jbiri",
      full_name: "Laylla Eleni Cassidy Jbiri",
      image: "coach-Laylla-Eleni-Cassidy-Jbiri.jpg",
      description: `
        <p>I am a regional and national level competitive athlete who is studying Sports Coaching and Performance Analysis in university. At the start of 2021, I begun training as an athlete under the instructions of Dwain and Tia, it was from this point that I began developing the mental and physical skills required to perform on a consistent basis. I am honoured to still be a valuable part of this team in the role of a coach at DCPA.</p>
        <p>I love working with the team and athletes at DCPA as it allows me to further develop my knowledge and understanding within the sports industry. Coaching allows me to become the best version of myself, as the day to day challenge I face provides me with a chance to self-reflect and apply a renewed mindset which I then apply to my coaching.</p>
        <p>When young people first join DCPA, I am in charge of identifying their current skill set (motor skills, co-ordination, running and jumping capabilities). I will develop a plan of progression with a set objective for the young athletes to improve in certain areas which enables them to progress onto the development group.</p>
      `,
      specialism:
        "Foundational athletic assessment—evaluating motor skills, coordination, running, and jumping—and building structured progression plans for new athletes.",
    },
    {
      url: "tia-marie-duval",
      full_name: "Tia Marie Duval",
      image: "coach-Tia-Marie-Duval.jpg",
      description: `
        <p>I hold a BSc degree in Sports, Exercise and Medicine, alongside a Level 2 Nutrition Coach and Level 1 Data Analysis qualification in Football.</p>
        <p>It gives me a great deal of pleasure to work at DCPA. I get to use the knowledge from my studies and put these skills into practice on a daily basis. With this, I am competent in assisting both athletes and parents alike on the steps young people within sport will need to undergo in order for them to achieve their goals.</p>
        <p>I oversee young people's development for individuals who are in the advanced training group, which covers nutrition advice, biomechanics, video analysis, training programme development, and various other areas.</p>
      `,
      specialism:
        "Advanced athlete development integrating biomechanics, video and data analysis, sports nutrition, and tailored training programme design.",
    },
  ];
  return coaches.find((c) => c.url === slug);
};

function CoachProfileContent() {
  const params = useParams();
  const slug = params.slug as string;
  const coach = getCoachData(slug.toLowerCase());

  if (!coach) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-stone-400 uppercase tracking-widest">
          Coach Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className=" min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          badge="DCPA Elite Coach"
          title={coach.full_name}
          description="Dedicated to developing technique and maximizing performance."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div
              className="prose prose-lg prose-stone max-w-none text-stone-600 dark:text-stone-200 font-light leading-relaxed 
                         first-letter:text-5xl first-letter:font-black first-letter:text-brand-primary first-letter:mr-3 first-letter:float-left"
              dangerouslySetInnerHTML={{ __html: coach.description }}
            />

            <div className="mt-10 p-6 border-l-4 border-brand-secondary bg-stone-100">
              <p className="text-stone-900 tracking-tight">
                Specialism: {coach.specialism}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative group perspective-1000">
              <div className="relative transform transition-all duration-500 group-hover:rotate-y-6 shadow-2xl overflow-hidden rounded-sm">
                <Image
                  width={500}
                  height={500}
                  src={`${baseUrl}${coach.image}`}
                  alt={coach.full_name}
                  className="w-full h-150 object-cover transition-all duration-700"
                />

                <div className="absolute bottom-0 left-0 w-full bg-brand-primary p-6">
                  <span className="block text-white text-3xl font-black uppercase tracking-tighter ">
                    {coach.full_name}
                  </span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-stone-200 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function CoachProfilePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading coach profile...</div>}>
      <CoachProfileContent />
    </Suspense>
  );
}