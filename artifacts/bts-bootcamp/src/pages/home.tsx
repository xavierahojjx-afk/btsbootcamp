import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ModuleCard } from "@/components/ModuleCard";
import { Users, Disc, Video, Tv, Info } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import { useEffect } from "react";

const carouselImages = [
  "https://preview.redd.it/240605-bts-2013-2023-photo-collection-v0-zq6kxd3olk4d1.jpeg?width=2048&format=pjpg&auto=webp&s=4c8542e6150010080843e7da4f6d61ba8b303d5c",
  "https://people.com/thmb/XezvCLlHLcTBzy_8smsUKEeHxf8=/343x228/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Spotify-BTS-SWIMSIDE-032326-1-6d3a2cd02c0e439fb8fdc81e3ef73540.jpg",
  "https://www.billboard.com/wp-content/uploads/media/BTS-map-of-the-soul-7-press-01-2020-billboard-1548.jpg?w=875&h=583&crop=1",
  "https://variety.com/wp-content/uploads/2020/08/bts-dynamite-music-video.jpg?w=1000&h=667&crop=1",
  "https://blogs-images.forbes.com/tamarherman/files/2018/01/Image-1-1200x800.jpg",
  "https://media1.popsugar-assets.com/files/thumbor/jLJPuh085lHZK38Zc8ulCUAyFRU=/fit-in/792x528/top/filters:format_auto():upscale()/2022/05/04/979/n/48749861/b63c87596272fe9b348ec3.81109691_GettyImages-.jpg"
];

const modules = [
  { slug: "bts", title: "Who is BTS", desc: "Meet the 7 members and learn their history", icon: <Users className="h-6 w-6" /> },
  { slug: "music", title: "Music", desc: "Albums, top songs, and member solos", icon: <Disc className="h-6 w-6" /> },
  { slug: "performances", title: "Performances", desc: "Iconic stages and dance practices", icon: <Video className="h-6 w-6" /> },
  { slug: "run-bts", title: "Run BTS", desc: "Their legendary variety show", icon: <Tv className="h-6 w-6" /> },
  { slug: "fun-facts", title: "Fun Facts", desc: "Inside jokes, ARMY lore, and more", icon: <Info className="h-6 w-6" /> }
];

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (emblaApi) {
      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [emblaApi]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl mx-auto px-4 py-12 space-y-16"
    >
      {/* Hero */}
      <section className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          BTS Bootcamp:<br />From Curious to ARMY
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
        </p>
        <div className="pt-4">
          <Link href="/bts">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Carousel */}
      <section className="overflow-hidden rounded-2xl relative" ref={emblaRef}>
        <div className="flex">
          {carouselImages.map((url, i) => (
            <div key={i} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 first:pl-0">
              <div className="h-64 rounded-xl overflow-hidden border shadow-sm">
                <img 
                  src={url} 
                  alt="BTS" 
                  className="w-full h-full object-cover" 
                  onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }} 
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto text-center space-y-4 bg-secondary/30 p-8 rounded-3xl">
        <p className="text-lg leading-relaxed">
          You don't need to know every lyric, fan chant, or inside joke — yet. This guide will help you understand BTS: the music, the members, the performances, and why millions around the world care so deeply.
        </p>
      </section>

      {/* Modules */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, idx) => (
            <motion.div 
              key={mod.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ModuleCard 
                {...mod} 
                isCompleted={false} 
              />
            </motion.div>
          ))}
        </div>
      </section>

      <p className="text-center text-sm text-muted-foreground">Made with love by Parul Verma and Xaviera Ho</p>

      <div className="flex justify-center pt-4">
        <Link href="/bts">
          <Button size="lg" variant="outline" className="gap-2 rounded-full px-8">
            Next: Who is BTS <span aria-hidden>→</span>
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}