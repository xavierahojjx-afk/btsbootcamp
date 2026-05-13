import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { members } from "@/data/members";
import { MemberCard } from "@/components/MemberCard";
import arirangCover from "@/assets/arirang-cover.png";

const timeline = [
  {
    year: "2010–2013",
    title: "Formation & Debut",
    image: "https://st1.bollywoodlife.com/wp-content/uploads/2021/05/bts.jpg?impolicy=Medium_Widthonly&w=1280&h=900",
    details: [
      "RM (then Rap Monster) was scouted by Big Hit Entertainment as a trainee in 2010.",
      "The full lineup formed over 2010–2012, with members joining from diverse backgrounds — j-hope as a street dancer, Jin recruited at a bus stop, Jimin from contemporary dance school.",
      "June 13, 2013: BTS officially debuted with 'No More Dream' from their first mini-album '2 COOL 4 SKOOL'.",
      "Unlike most K-pop acts, BTS wrote and produced their own music from day one — unusual for debut artists under smaller labels.",
      "They faced skepticism: Big Hit was a tiny company compared to giants like SM, YG, and JYP."
    ]
  },
  {
    year: "2013–2015",
    title: "Underdog Years",
    image: "https://synnistry.com/wp-content/uploads/2025/05/Bts_I_Need_U_1.jpg",
    details: [
      "The early years were brutal: low budgets, little media coverage, near-zero chart success.",
      "ARMY (Adorable Representative MC for Youth) fandom officially launched in July 2013 — it grew organically through social media when few entertainment outlets covered BTS.",
      "The 'School Trilogy' addressed teen struggles with identity, pressure, and rebellion — resonating with youth worldwide.",
      "'I Need U' (2015) from the 'The Most Beautiful Moment in Life: Part 1' was a pivotal turning point — their first music video to go viral, showing a darker, more emotionally raw side.",
      "Despite multiple awards show nominations, they were repeatedly snubbed — fueling a determined underdog story."
    ]
  },
  {
    year: "2016–2018",
    title: "Wings & Global Breakthrough",
    image: "https://blogs-images.forbes.com/tamarherman/files/2018/01/Image-1-1200x800.jpg",
    details: [
      "'Wings' (2016) was a creative leap — inspired by Hermann Hesse's Demian, each member received their own solo track.",
      "'Blood Sweat & Tears' introduced a more mature, artistically ambitious BTS — the visual storytelling in the MV was widely analyzed.",
      "May 2017: BTS won Top Social Artist at the Billboard Music Awards — the first K-pop act to win at the BBMAs, competing against Ariana Grande, Selena Gomez, Justin Bieber.",
      "'DNA' (September 2017) became their US pop breakthrough — premiered at the EMAs and entered the Billboard Hot 100.",
      "The 'Love Yourself: Her' era began the most successful album trilogy in K-pop history.",
      "September 2018: BTS spoke at the United Nations General Assembly — RM delivered a speech on self-love to world leaders."
    ]
  },
  {
    year: "2019–2020",
    title: "Stadium Era & Grammy Recognition",
    image: "https://www.billboard.com/wp-content/uploads/media/BTS-map-of-the-soul-7-press-02-2020-billboard-1548.jpg?w=942&h=628&crop=1",
    details: [
      "'Love Yourself: Speak Yourself' (2019) tour — BTS became the first Korean act to headline stadium concerts, including Wembley Stadium in London (sold out in 90 minutes).",
      "'Map of the Soul: Persona' (2019) debuted #1 on the Billboard 200 — their third consecutive chart-topper.",
      "August 2020: 'Dynamite' became the first Korean act to debut at #1 on the Billboard Hot 100 — an all-English disco-pop track recorded during COVID lockdowns.",
      "Their Grammy nomination for Best Pop Duo/Group Performance with 'Dynamite' made them the first K-pop act nominated at the Grammys.",
      "They performed 'Dynamite' live at the 2021 Grammy telecast — watched by over 28 million viewers."
    ]
  },
  {
    year: "2022–2025",
    title: "Solo Eras & Military Service",
    image: "https://media1.popsugar-assets.com/files/thumbor/jLJPuh085lHZK38Zc8ulCUAyFRU=/fit-in/792x528/top/filters:format_auto():upscale()/2022/05/04/979/n/48749861/b63c87596272fe9b348ec3.81109691_GettyImages-.jpg",
    details: [
      "'Proof' (2022) anthology released to celebrate 9 years — a deeply personal career retrospective with unreleased demos, behind-the-scenes tracks, and fan favorites.",
      "Each member pursued solo work: RM released 'Indigo', j-hope 'Jack in the Box', SUGA 'D-DAY (Agust D)', Jimin's 'Like Crazy' hit #1 Hot 100, V released 'Layover', Jung Kook's 'Golden' album broke streaming records.",
      "2023–2025: All members fulfilled mandatory Korean military service — a tradition in South Korea. Jin enlisted first (December 2022), Jung Kook was last to discharge (June 2025).",
      "Even during service, their solo releases continued charting globally and ARMY kept the fandom alive worldwide."
    ]
  },
  {
    year: "2026–Present",
    title: "The Reunion & Arirang Comeback",
    image: arirangCover,
    details: [
      "2026: All 7 members completed military service and reunited as a full group — one of the most anticipated comebacks in K-pop history.",
      "The 'Arirang' album was released as a celebration of Korean heritage and homecoming — named after Korea's most beloved traditional folk song.",
      "The album blends BTS's signature pop production with traditional Korean sounds, symbolizing their journey back to their roots after years apart.",
      "Their reunion concert at Gwanghwamun Gate, Seoul became one of the most streamed live events in history — a full-circle moment for the group and ARMY."
    ]
  }
];

export default function Bts() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-16"
    >
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Who is BTS?</h1>
        <p className="text-lg leading-relaxed text-muted-foreground bg-secondary/30 p-6 rounded-2xl">
          BTS (방탄소년단) is a seven-member South Korean group that debuted in 2013. What started as an underdog story has become one of music's greatest phenomena — breaking records, speaking to millions, and building a fandom called ARMY that spans every continent.
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">The Members</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, idx) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <MemberCard {...member} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="space-y-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center">Their History</h2>
        
        <div className="relative border-l-2 md:border-l-0 md:border-t-0 md:border-l-transparent ml-4 md:ml-0">
          {/* Vertical line for desktop (centered) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />
          {/* Vertical line for mobile (left aligned) */}
          <div className="block md:hidden absolute left-[-1px] top-0 bottom-0 w-0.5 bg-primary/20" />

          <div className="space-y-12 py-4">
            {timeline.map((era, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={era.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[-21px] md:left-1/2 top-0 md:top-8 w-4 h-4 rounded-full bg-background border-4 border-primary md:-translate-x-1/2 z-10" />

                  {/* Content card */}
                  <div className={`w-full md:w-1/2 pl-6 md:pl-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                      <div className="mb-4">
                        <span className="text-xl font-bold text-primary block mb-1">{era.year}</span>
                        <h3 className="text-2xl font-bold text-foreground">{era.title}</h3>
                      </div>
                      
                      <div className="mb-6 h-48 w-full rounded-xl overflow-hidden bg-primary/10">
                        <img 
                          src={era.image} 
                          alt={era.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLElement;
                            target.style.display = 'none';
                            target.parentElement!.className = "mb-6 h-48 w-full rounded-xl bg-gradient-to-br from-primary/20 to-primary/40";
                          }}
                        />
                      </div>

                      <ul className="space-y-2">
                        {era.details.map((detail, dIdx) => (
                          <li key={dIdx} className="text-muted-foreground flex gap-3 text-sm md:text-base">
                            <span className="text-primary mt-1">•</span>
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Empty space for the other side on desktop */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <Link href="/music">
          <Button size="lg" variant="outline" className="gap-2 rounded-full px-8">
            Next: Music <span aria-hidden>→</span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
