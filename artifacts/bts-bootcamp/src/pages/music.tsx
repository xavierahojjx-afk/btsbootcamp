import { motion } from "framer-motion";
import { albums } from "@/data/albums";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Disc, Star, Music as MusicIcon } from "lucide-react";

const topSongs = [
  // 2026 — Arirang (embed shows placeholder — no Spotify ID yet for new release)
  { title: "Swim", spotifyId: "58Hn5c1i69U3o9t6a3d6R1" },
  { title: "Body to Body", spotifyId: "2O8cRiXXvTCpgOa6eXRXv2" },
  // 2023
  { title: "Take Two", spotifyId: "4k6Uh1HXdhbkQdcX9KRDU7" },
  // 2021
  { title: "My Universe", spotifyId: "1bWIQPsYQL91z3HtPPR2lI" },
  { title: "Butter", spotifyId: "3VqeTFIvhxu3DIe4eZVzGq" },
  { title: "Permission to Dance", spotifyId: "3XYRV7ZSHqIRDG87DKTtry" },
  // 2020
  { title: "Life Goes On", spotifyId: "5FVbvttjEvQ8r2BgUcJgNg" },
  { title: "Dynamite", spotifyId: "5aHwYjiSGgJAxy10mBMlDT" },
  { title: "ON", spotifyId: "5vSrBdKlnFO3TyaW6bNkp3" },
  // 2019
  { title: "Boy With Luv", spotifyId: "5KawlOMHjWeUjQtnuRs22c" },
  // 2018
  { title: "Euphoria", spotifyId: "3p6hnejEQYXkiTO1lAzVc0" },
  { title: "Magic Shop", spotifyId: "2tMBCYj22KxtmkAACIvvk4" },
  { title: "Fake Love", spotifyId: "3PkpFzBNBVsPnmFdRuoGNq" },
  // 2017
  { title: "DNA", spotifyId: "3nAq2hCr1oWAq7C5tBpFYB" },
  { title: "MIC Drop", spotifyId: "2SYa5Lx1uoCvyDIW4oee9b" },
  { title: "Spring Day", spotifyId: "02q0ZnV2L4XByzEvWZJqBC" },
  // 2016
  { title: "Blood Sweat & Tears", spotifyId: "7iuB4bvOkLNMpFrmH8OKQR" },
  { title: "Run BTS", spotifyId: "69xohKu8C1fsflYAiSNbwM" },
  // 2015
  { title: "I Need U", spotifyId: "2ySKRXKN58cbIlY1cxd80y" },
];

const albumCovers: Record<string, string> = {
  "arirang": "https://ichef.bbci.co.uk/news/480/cpsprodpb/86bc/live/35abef50-238c-11f1-9336-9f1d049f3214.jpg.webp",
  "anthology": "https://preview.redd.it/240605-bts-2013-2023-photo-collection-v0-fq8942u2mk4d1.jpeg?width=2048&format=pjpg&auto=webp&s=1c4215c4c50c1791fff2eb8ee31756e7496d4cce",
  "proof": "https://media1.popsugar-assets.com/files/thumbor/jLJPuh085lHZK38Zc8ulCUAyFRU=/fit-in/792x528/top/filters:format_auto():upscale()/2022/05/04/979/n/48749861/b63c87596272fe9b348ec3.81109691_GettyImages-.jpg",
  "butter": "https://variety.com/wp-content/uploads/2020/08/bts-dynamite-music-video.jpg?w=1000&h=667&crop=1",
  "be": "https://www.billboard.com/wp-content/uploads/media/BTS-map-of-the-soul-7-press-02-2020-billboard-1548.jpg?w=942&h=628&crop=1",
  "map-of-the-soul-7": "https://www.billboard.com/wp-content/uploads/media/BTS-map-of-the-soul-7-press-01-2020-billboard-1548.jpg?w=875&h=583&crop=1",
  "love-yourself-answer": "https://blogs-images.forbes.com/tamarherman/files/2018/01/Image-1-1200x800.jpg",
  "love-yourself-tear": "https://images.squarespace-cdn.com/content/v1/5aa2069c25bf02363bf5c7c4/1594002989662-KXCNQV9OLAOTNJFVK2GZ/63141160-A2AA-4EE1-A47A-E4A5773D5728_1_201_a.jpeg",
  "love-yourself-her": "https://static.wikia.nocookie.net/the-bangtan-boys/images/3/34/BTS_Comeback_Show_DNA.jpg/revision/latest/scale-to-width-down/268?cb=20190310195730",
  "wings": "https://images.squarespace-cdn.com/content/v1/5aa2069c25bf02363bf5c7c4/e86e194c-5336-4258-962c-705cedaf5e7e/BTS-No-More-Dream-2.jpg",
  "dark-wild": "https://www.generasia.com/w/images/thumb/0/0d/BTS_-_NO_MORE_DREAM_promo.jpg/250px-BTS_-_NO_MORE_DREAM_promo.jpg"
};

const memberSolos = [
  { artist: "RM", title: "Indigo", year: 2022, description: "Art-pop album exploring identity, love, and humanity. Features collaborations with international artists.", highlight: "Wild Flower, Yun", mood: "Artistic" },
  { artist: "Jin", title: "The Astronaut", year: 2022, description: "An emotional farewell song gifted by Coldplay before Jin's military service. About departing but returning.", highlight: "The Astronaut", mood: "Heartfelt" },
  { artist: "SUGA", title: "D-DAY (Agust D)", year: 2023, description: "Final chapter of the Agust D trilogy. A raw, cathartic confrontation with inner demons and societal pressure.", highlight: "Haiku, Snooze, People Pt.2", mood: "Intense" },
  { artist: "j-hope", title: "Jack In The Box", year: 2022, description: "Genre-defying, dark, ambitious debut solo album. A complete artistic statement away from BTS's usual sound.", highlight: "MORE, Arson", mood: "Bold" },
  { artist: "Jimin", title: "FACE", year: 2023, description: "Jimin's debut EP facing insecurities and the pressure of expectations. 'Like Crazy' hit #1 on Billboard Hot 100.", highlight: "Like Crazy, Set Me Free Pt.2", mood: "Vulnerable" },
  { artist: "V", title: "Layover", year: 2023, description: "Mellow, vintage-inspired jazz and R&B. V at his most artistic and experimental.", highlight: "Slow Dancing, Rainy Days", mood: "Dreamy" },
  { artist: "Jung Kook", title: "Golden", year: 2023, description: "An explosive debut solo album. 'Seven' and 'Standing Next to You' cemented him as a global pop solo artist.", highlight: "Seven, Standing Next to You, 3D", mood: "Versatile" }
];

export default function Music() {
  return (
    <div className="relative">
      {/* Sticky Nav */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container max-w-5xl mx-auto px-4 py-4 flex justify-center gap-4 md:gap-8 overflow-x-auto">
          <a href="#top-songs" className="text-sm md:text-base font-medium hover:text-primary transition-colors flex items-center gap-2 whitespace-nowrap">
            <MusicIcon className="w-4 h-4" /> Top Songs
          </a>
          <a href="#albums" className="text-sm md:text-base font-medium hover:text-primary transition-colors flex items-center gap-2 whitespace-nowrap">
            <Disc className="w-4 h-4" /> Albums
          </a>
          <a href="#solos" className="text-sm md:text-base font-medium hover:text-primary transition-colors flex items-center gap-2 whitespace-nowrap">
            <Star className="w-4 h-4" /> Member Solos
          </a>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-4 py-12 space-y-24">
        {/* Section 1: Top Songs */}
        <section id="top-songs" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-primary flex items-center justify-center gap-3">
              <MusicIcon className="h-8 w-8" />
              Top BTS Songs
            </h2>
            <p className="text-lg text-muted-foreground">The tracks you need to know.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topSongs.map((song, idx) => (
              <motion.div
                key={song.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <iframe
                  style={{ borderRadius: "12px" }}
                  src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator`}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={song.title}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 2: Albums Timeline */}
        <section id="albums" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-primary flex items-center justify-center gap-3">
              <Disc className="h-8 w-8" />
              Albums
            </h2>
            <p className="text-lg text-muted-foreground">The musical journey of BTS.</p>
          </div>
          <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-12 py-4">
            {albums.map((album, idx) => (
              <motion.div 
                key={album.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-background border-4 border-primary" />
                
                <div className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
                    <div className="h-20 w-20 shrink-0 rounded-lg overflow-hidden border shadow-sm bg-primary/10">
                      <img 
                        src={albumCovers[album.id]} 
                        alt={album.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLElement;
                          target.style.display = 'none';
                          target.parentElement!.className = "h-20 w-20 shrink-0 rounded-lg bg-gradient-to-br from-primary/20 to-primary/40";
                        }}
                      />
                    </div>
                    <div className="flex-grow flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-primary mb-1">{album.year}</div>
                        <h3 className="text-2xl font-bold">{album.title}</h3>
                      </div>
                      <Badge variant="secondary" className="w-fit text-sm whitespace-nowrap">{album.themes}</Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mt-6">
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Key Tracks</h4>
                      <div className="flex flex-wrap gap-2">
                        {album.keyTracks.map(track => (
                          <Badge key={track} variant="outline" className="bg-background">{track}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-secondary/20 p-4 rounded-xl">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Why It Matters</h4>
                      <p className="text-foreground">{album.whyItMatters}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 3: Member Solos */}
        <section id="solos" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-primary flex items-center justify-center gap-3">
              <Star className="h-8 w-8" />
              Member Solos
            </h2>
            <p className="text-lg text-muted-foreground">Individual eras and artistry.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memberSolos.map((solo, idx) => (
              <motion.div
                key={solo.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full hover:shadow-md transition-all border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-primary">{solo.artist}</span>
                      <span className="text-sm font-medium text-muted-foreground">{solo.year}</span>
                    </div>
                    <CardTitle className="text-xl">{solo.title}</CardTitle>
                    <div className="pt-2">
                      <Badge variant="secondary" className="text-xs">{solo.mood}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{solo.description}</p>
                    <div>
                      <p className="text-xs font-semibold uppercase text-primary mb-1">Highlights</p>
                      <div className="flex flex-wrap gap-1">
                        {solo.highlight.split(', ').map(track => (
                          <Badge key={track} variant="outline" className="text-xs">{track}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
