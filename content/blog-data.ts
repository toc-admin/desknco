import type { StaticImageData } from "next/image";
import receptionImage from "@/assets/images/blog/reception.webp";
import longTermRentImage from "@/assets/images/blog/longTermRent.webp";
import dayRentImage from "@/assets/images/blog/dayRent.webp";

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  /** Markdown string */
  content: string;
  coverImage: StaticImageData;
  author: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  category: string;
  /** Reading time in minutes */
  readingTime: number;
};

/**
 * PRIVREMENO: statički blog podaci preneseni 1:1 iz legacy-vite/data/blogs.js
 * dok se sadržaj ne preseli u Supabase.
 */
export const blogPosts: BlogPost[] = [
  {
    id: 4,
    slug: "novo-poglavlje-toz-deskco",
    title: "TOZ dobiva novo poglavlje - kako je nastao Desk&Co",
    excerpt:
      "Nekadašnja Tvornica olovaka Zagreb postala je dom modernog načina rada. Otkrijte kako je prostor povijesti pretvoren u suvremeni coworking i uredski koncept.",
    content: `
# TOZ dobiva novo poglavlje - kako je nastao Desk&Co

Tvornica olovaka Zagreb (TOZ) desetljećima je bila simbol stvaranja, preciznosti i rada. Danas, u istim zidovima, ponovno se stvaraju ideje - ali ovoga puta digitalne, kreativne i suvremene. Desk&Co je preobrazio industrijsku ikonu u **inspirativan coworking i uredski prostor**, čuvajući duh prošlosti, ali dišući punim plućima budućnosti.

## Od olovaka do ideja

Zgrada TOZ-a bila je mjesto gdje su generacije stvarale - sada je to mjesto gdje generacije stvaratelja rade. Renovacija je provedena s posebnom pažnjom: **autentični elementi industrijskog dizajna** - betonski stropovi, cigleni zidovi i metalne konstrukcije - očuvani su i oplemenjeni toplim, modernim detaljima.

Rezultat? Prostor koji priča priču - o tradiciji, radu i transformaciji.

## Dizajn koji inspirira

Desk&Co je primjer kako prostor može utjecati na atmosferu, kreativnost i fokus. Interijer kombinira **industrijski šarm i suvremeni minimalizam**, stvarajući balans između profesionalnog i opuštenog. Dominiraju prirodni materijali, meko svjetlo i zeleni kutci koji unose dašak prirode u urbanu svakodnevicu.

Svaki kutak ima svoju svrhu - lounge zona za razgovor uz kavu, open-space zone za timski rad, tihe sobe za fokus i privatni uredi za one koji trebaju mir.

## Od zajednice do pokreta

Desk&Co nije samo prostor - to je **živa zajednica profesionalaca**. Poduzetnici, freelanceri, startup timovi i kreativci svakodnevno dijele ideje, resurse i iskustva. U takvom okruženju stvaraju se suradnje, projekti i nova poznanstva.

Coworking nije samo fizički prostor - to je način razmišljanja.  
I TOZ je ponovno - tvornica, ali ovaj put **tvornica ideja**.

## Zaključak

Desk&Co je spoj povijesti i budućnosti, rada i inspiracije. To je mjesto gdje se stari Zagreb susreće s novim načinom poslovanja - i gdje svaki radni dan ima priču vrijednu zapisivanja.
    `,
    coverImage: receptionImage,
    author: "Leonardo Zovko",
    date: "2025-10-18",
    readingTime: 8,
    category: "Inspiracija",
  },
  {
    id: 5,
    slug: "fleksibilnost-nova-norma",
    title: "Fleksibilnost kao nova norma - zašto coworking mijenja pravila igre",
    excerpt:
      "U svijetu koji se brzo mijenja, tvrtke sve više traže fleksibilne prostore. Coworking postaje standard modernog poslovanja - evo zašto.",
    content: `
# Fleksibilnost kao nova norma - zašto coworking mijenja pravila igre

Radni svijet više nikada neće biti isti. Pandemija je promijenila naše navike, tehnologija je ubrzala sve procese, a vrijednosti zaposlenika evoluirale su - ljudi žele slobodu, fleksibilnost i balans. Upravo zato coworking više nije trend, nego **nova norma**.

## Novi način razmišljanja o radu

Klasični ured više nije dovoljan. Ljudi žele birati **kako, kada i gdje** rade. Coworking prostori omogućuju upravo to - slobodu organizacije, pristup profesionalnom okruženju i osjećaj pripadnosti zajednici.

Desk&Co je primjer prostora koji podržava ovaj novi model rada: nudi **fleksibilne pakete**, mogućnost kratkoročnog ili dugoročnog najma te kombinaciju privatnosti i suradnje.

## Zašto tvrtke prelaze na coworking?

- **Smanjeni troškovi:** nema ulaganja u uređenje, režije ni održavanje.  
- **Brzina pokretanja:** uselite se i radite istog dana.  
- **Mogućnost rasta:** tim od 3 osobe danas, 10 sutra - prostor se prilagođava vama.  
- **Zajednica:** networking i suradnje s drugim tvrtkama i freelancerima.  

Coworking je fleksibilan, skalabilan i humaniji model poslovanja.

## Desk&Co pristup fleksibilnosti

U Desk&Co-u svaki korisnik ima pristup onome što mu treba - **privatni ured**, **coworking zona**, **sobe za sastanke**, **event prostor** ili **business club**.  
Sve pod istim krovom, u prostoru koji odiše profesionalnošću, ali i toplinom.

Poseban naglasak stavljen je na **dizajn i udobnost** - jer fleksibilnost ne znači kompromis u kvaliteti.

## Budućnost rada je fleksibilna

U svijetu gdje se sve mijenja, jedino što ostaje konstantno je potreba za prilagodljivošću.  
Desk&Co tu prilagodljivost pretvara u iskustvo - iskustvo rada bez granica.

Ako tražite prostor koji raste s vama i vašim idejama, možda ste ga upravo pronašli.
    `,
    coverImage: longTermRentImage,
    author: "Leonardo Zovko",
    date: "2025-10-20",
    readingTime: 8,
    category: "Trendovi",
  },
  {
    id: 6,
    slug: "rad-s-pogledom",
    title: "Rad s pogledom - kako prostor oblikuje produktivnost",
    excerpt:
      "Dizajn prostora ima ogroman utjecaj na motivaciju, fokus i zadovoljstvo. Pogledajte kako Desk&Co koristi dizajn za poticanje produktivnosti.",
    content: `
# Rad s pogledom - kako prostor oblikuje produktivnost

Kvaliteta prostora u kojem radimo ima daleko veći utjecaj nego što mislimo. Boje, svjetlo, zvuk, mirisi i raspored - sve to oblikuje naš fokus, energiju i zadovoljstvo. U Desk&Co-u, svaki detalj dizajniran je s jednom idejom: **stvoriti prostor koji potiče produktivnost, ali i dobrobit**.

## Snaga svjetla i prirode

Prirodno svjetlo ključan je faktor. Velike staklene površine u Desk&Co prostoru propuštaju obilje dnevne svjetlosti, što dokazano poboljšava koncentraciju i raspoloženje.  
Uz to, prostor je prožet zelenilom - od biljaka do drvenih tekstura - jer priroda u uredu smanjuje stres i povećava kreativnost.

## Boje koje motiviraju

Dizajn interijera u Desk&Co-u koristi neutralne tonove s akcentima zelene i crne, stvarajući balans između elegancije i energije.  
To nije slučajno - **zelena potiče osjećaj mira i fokusa**, dok crna dodaje dozu ozbiljnosti i luksuza.

## Funkcionalnost na prvom mjestu

Prostor je podijeljen u zone koje odgovaraju različitim stilovima rada:  
- tihe sobe za fokus i privatne pozive,  
- zajedničke zone za brainstorming,  
- lounge prostori za opuštanje i neformalne razgovore,  
- sale za sastanke opremljene vrhunskom tehnologijom.  

Sve to doprinosi osjećaju da prostor “radi za vas”, a ne obrnuto.

## Ured koji inspirira

Kada se osjećate ugodno, inspirirano i povezano s prostorom, to izravno utječe na kvalitetu rada.  
Desk&Co nije slučajno dizajniran - on je **kuriran**: svaka fotelja, svaka lampa, svaki komad namještaja ima svoju svrhu.

## Zaključak

Produktivnost nije samo disciplina - to je rezultat okruženja.  
Zato Desk&Co nije samo ured, već pažljivo osmišljeno iskustvo koje spaja funkcionalnost, estetiku i inspiraciju.  
Rad s pogledom? Da - ali i s osjećajem da ste na pravom mjestu.
    `,
    coverImage: dayRentImage,
    author: "Leonardo Zovko",
    date: "2025-10-22",
    readingTime: 9,
    category: "Dizajn",
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRecentBlogs(limit = 3): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}
