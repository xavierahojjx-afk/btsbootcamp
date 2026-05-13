import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { albums } from "@/data/albums";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Disc, Star, Music as MusicIcon } from "lucide-react";
import arirangCover from "@/assets/arirang-cover.png";

const topSongs = [
  // 2026 — Arirang
  { title: "Swim", spotifyId: "68lbSrXDORS51pmyjZv712" },
  { title: "Body to Body", spotifyId: "02PyZNzTdzA1Nbxycnv93V" },
  // 2023
  { title: "Take Two", spotifyId: "5IAESfJjmOYu7cHyX557kz" },
  // 2021
  { title: "My Universe", spotifyId: "1bWIQPsYQL91z3HtPPR2lI" },
  { title: "Butter", spotifyId: "3VqeTFIvhxu3DIe4eZVzGq" },
  { title: "Permission to Dance", spotifyId: "3XYRV7ZSHqIRDG87DKTtry" },
  // 2020
  { title: "Life Goes On", spotifyId: "5FVbvttjEvQ8r2BgUcJgNg" },
  { title: "Dynamite", spotifyId: "5aHwYjiSGgJAxy10mBMlDT" },
  { title: "ON", spotifyId: "0fZRNhPJ4AGmwY7rkpdbqK" },
  // 2019
  { title: "Boy With Luv", spotifyId: "5KawlOMHjWeUjQtnuRs22c" },
  // 2018
  { title: "Epiphany", spotifyId: "6L88EH68XwlaXwvChlTS41" },
  { title: "Euphoria", spotifyId: "3p6hnejEQYXkiTO1lAzVc0" },
  { title: "Magic Shop", spotifyId: "2tMBCYj22KxtmkAACIvvk4" },
  { title: "Fake Love", spotifyId: "3aW0ds4A4tSQDIp75FqWTo" },
  // 2017
  { title: "DNA", spotifyId: "3uRLwBjI2TahxslcMTvpFs" },
  { title: "MIC Drop", spotifyId: "2SYa5Lx1uoCvyDIW4oee9b" },
  { title: "Spring Day", spotifyId: "02q0ZnV2L4XByzEvWZJqBC" },
  // 2016
  { title: "Blood Sweat & Tears", spotifyId: "0oSNOJEcBIKNcQzRc5TfyR" },
  { title: "Run BTS", spotifyId: "69xohKu8C1fsflYAiSNbwM" },
  // 2015
  { title: "I Need U", spotifyId: "2ySKRXKN58cbIlY1cxd80y" },
];

const albumCovers: Record<string, string> = {
  "arirang":              arirangCover,
  "anthology":            "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0217db30ce3f081d6818a8ad49",
  "proof":                "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0217db30ce3f081d6818a8ad49",
  "butter":               "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02a7e481899b7e0396f93d10b8",
  "be":                   "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02c07d5d2fdc02ae252fcd07e5",
  "map-of-the-soul-7":   "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a305c82beadd829638dd8c36",
  "love-yourself-answer": "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02af396dce4438624ec801ff1a",
  "love-yourself-tear":   "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02a274bd961be8afb88d0d5c54",
  "love-yourself-her":    "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0240f078d0a28bffb93e2e2c11",
  "wings":                "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028bd5d941f9ced8e7f9c60dd4",
  "dark-wild":            "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02abe7090bc3ae94d741dfaf6b",
};

type SoloAlbum = {
  title: string;
  year: number;
  cover: string;
  description: string;
  highlights: string[];
};

type MemberSolo = {
  artist: string;
  mood: string;
  albums: SoloAlbum[];
};

const memberSolos: MemberSolo[] = [
  {
    artist: "RM",
    mood: "Artistic & Introspective",
    albums: [
      {
        title: "Indigo",
        year: 2022,
        cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02fa60e8a8d5ca09efc6098175",
        description: "Art-pop debut exploring identity, love, and humanity with international collaborators including Anderson .Paak, Erykah Badu, and Mahalia.",
        highlights: ["Wild Flower", "Yun", "Still Life"],
      },
      {
        title: "mono.",
        year: 2018,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02080a745e13dec66b01f7b318",
        description: "A lo-fi mixtape of wandering and loneliness — RM's most raw and personal introspective work, inspired by travel.",
        highlights: ["moonchild", "forever rain", "tokyo"],
      },
    ],
  },
  {
    artist: "Jin",
    mood: "Heartfelt",
    albums: [
      {
        title: "Happy",
        year: 2024,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e021dcf069284321bef1306d6ec",
        description: "Jin's first mini-album after completing military service — a joyful, celebratory return full of bright pop energy and gratitude.",
        highlights: ["Running Wild", "I'll Be There", "Another Level"],
      },
      {
        title: "The Astronaut",
        year: 2022,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0243aaff780ea621da5ce4eb0a",
        description: "An emotional farewell single gifted by Coldplay before his military service. A heartfelt letter to ARMY about departing but promising to return.",
        highlights: ["The Astronaut"],
      },
    ],
  },
  {
    artist: "SUGA (Agust D)",
    mood: "Intense & Raw",
    albums: [
      {
        title: "D-DAY",
        year: 2023,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02fa9247b68471b82d2125651e",
        description: "The final chapter of the Agust D trilogy — a raw, cathartic confrontation with inner demons, fame, and societal pressure.",
        highlights: ["Haiku", "Snooze", "People Pt.2"],
      },
      {
        title: "D-2",
        year: 2020,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0253bfecd78b83e97c4f0794e4",
        description: "A powerful mixtape exploring rage, depression, and critique of the music industry through genre fusion and rapid-fire rap.",
        highlights: ["Daechwita", "Burn It", "Interlude: Set Me Free"],
      },
      {
        title: "Agust D",
        year: 2016,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d50c63294b5dd4f6b7f79429",
        description: "SUGA's debut mixtape — unflinchingly honest about mental health, hometown roots, and the cost of chasing dreams.",
        highlights: ["Give It To Me", "The Last", "724148"],
      },
    ],
  },
  {
    artist: "j-hope",
    mood: "Bold & Versatile",
    albums: [
      {
        title: "Hope on the Street Vol. 1",
        year: 2024,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02c38c67ad56a314ba5669242d",
        description: "A dance-focused album inspired by street dance culture, capturing j-hope's roots as a dancer before he became an idol.",
        highlights: ["NEURON", "i don't know", "lock / unlock"],
      },
      {
        title: "Jack In The Box",
        year: 2022,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02569b887843ceee392b65557b",
        description: "Dark, genre-defying studio debut showcasing j-hope's artistic ambition far beyond his sunny public image.",
        highlights: ["MORE", "Arson", "Equal Sign"],
      },
      {
        title: "Hope World",
        year: 2018,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02683e016dc13b030a930d4d92",
        description: "Debut mixtape — bright, playful, and genre-hopping, establishing j-hope's identity as BTS's sunshine with real musical depth.",
        highlights: ["Daydream", "Hope World", "Airplane"],
      },
    ],
  },
  {
    artist: "Jimin",
    mood: "Vulnerable & Expressive",
    albums: [
      {
        title: "MUSE",
        year: 2024,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f02c451189a709b9a952aaec",
        description: "Second album exploring love as a muse for creativity, blending R&B and pop in an emotionally layered sophomore release.",
        highlights: ["Who", "Smeraldo Garden Marching Band", "Be Mine"],
      },
      {
        title: "FACE",
        year: 2023,
        cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e022b46078245d0120690eb560d",
        description: "Debut EP confronting insecurities and the pressure of expectations. 'Like Crazy' hit #1 on the Billboard Hot 100.",
        highlights: ["Like Crazy", "Set Me Free Pt.2", "Face-off"],
      },
    ],
  },
  {
    artist: "V",
    mood: "Dreamy & Artistic",
    albums: [
      {
        title: "Layover",
        year: 2023,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028e504c5aedaae49a73ed4963",
        description: "A mellow, vintage-inspired debut blending jazz, R&B, and cinematic soundscapes — V at his most artistic and experimental.",
        highlights: ["Slow Dancing", "Rainy Days", "Blue"],
      },
    ],
  },
  {
    artist: "Jung Kook",
    mood: "Versatile & Global",
    albums: [
      {
        title: "Golden",
        year: 2023,
        cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02bf5cce5a0e1ed03a626bdd74",
        description: "Explosive debut solo album. 'Seven' and 'Standing Next to You' cemented Jung Kook as a mainstream global pop solo artist.",
        highlights: ["Seven", "Standing Next to You", "3D"],
      },
    ],
  },
];

function AlbumCoverImg({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className ?? "w-full h-full object-cover"}
      onError={(e) => {
        const t = e.target as HTMLImageElement;
        t.style.display = "none";
        if (t.parentElement) t.parentElement.className += " bg-gradient-to-br from-primary/20 to-primary/40";
      }}
    />
  );
}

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
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="h-20 w-20 shrink-0 rounded-lg overflow-hidden border shadow-sm bg-primary/10">
                      <AlbumCoverImg src={albumCovers[album.id]} alt={album.title} />
                    </div>
                    <div className="flex-grow flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-primary mb-1">{album.year}</div>
                        <h3 className="text-2xl font-bold">{album.title}</h3>
                        <Badge variant="secondary" className="mt-2 text-sm">{album.themes}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-secondary/20 p-4 rounded-xl">
                    <p className="text-foreground">{album.whyItMatters}</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {memberSolos.map((member, idx) => (
              <motion.div
                key={member.artist}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full hover:shadow-md transition-all border-primary/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl text-primary">{member.artist}</CardTitle>
                      <Badge variant="secondary" className="text-xs">{member.mood}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {member.albums.map((album) => (
                      <div key={album.title} className="flex gap-3">
                        <div className="h-16 w-16 shrink-0 rounded-lg overflow-hidden border shadow-sm bg-primary/10">
                          <AlbumCoverImg src={album.cover} alt={album.title} />
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-semibold text-sm">{album.title}</span>
                            <span className="text-xs text-muted-foreground">{album.year}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{album.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {album.highlights.map((track) => (
                              <Badge key={track} variant="outline" className="text-xs px-1.5 py-0">{track}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-4">
          <Link href="/performances">
            <Button size="lg" variant="outline" className="gap-2 rounded-full px-8">
              Next: Performances <span aria-hidden>→</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
