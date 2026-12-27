import { type DatabaseContext } from "@liexp/backend/lib/context/db.context.js";
import { type LoggerContext } from "@liexp/backend/lib/context/logger.context.js";
import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { KeywordEntity } from "@liexp/backend/lib/entities/Keyword.entity.js";
import { LinkEntity } from "@liexp/backend/lib/entities/Link.entity.js";
import { MediaEntity } from "@liexp/backend/lib/entities/Media.entity.js";
import { StoryEntity } from "@liexp/backend/lib/entities/Story.entity.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { type BlockNoteDocument } from "@liexp/io/lib/http/Common/BlockNoteDocument.js";
import {
  type Color,
  type Tag,
  type URL,
} from "@liexp/io/lib/http/Common/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type ControllerError } from "../io/ControllerError.js";

/**
 * Idempotent seeder for the nine historical maps of Tartary/Tartaria
 * (1609-1851), registered as part of the same series as the Ortelius map
 * and the CIA document:
 *
 *  1. Jodocus Hondius, "China Tartaria" (1609)
 *  2. Willem Janszoon Blaeu, "Tartary, or the Empire of the Great Khan" (1634)
 *  3. Joan Blaeu, "Tartaria sive Magni Chami Imperivm" (1665)
 *  4. Giacomo Cantelli da Vignola, "Great Tartary" (1683)
 *  5. Herman Moll, "Great Tartary" (1732)
 *  6. Guillaume de l'Isle, "Carte de Tartarie" (1757)
 *  7. John Cary, "A New Map of Chinese & Independent Tartary" (1806)
 *  8. John Thomson, "Tartary" (1814)
 *  9. John Tallis / John Rapkin, "Independent Tartary" (1851)
 *
 * Each map becomes a Documentary event with its cartographer as author actor,
 * source URL(s) as links, the map as media, and the shared keyword "Tartaria"
 * plus a grouping Story. Existing rows are reused (find-or-create), so the
 * seeder is safe to run on every startup, mirroring `seedNations`.
 */

interface BlockNoteBlock {
  type: string;
  id: string;
  props: Record<string, unknown>;
  content: unknown;
  children: unknown[];
}

const block = (id: string, type: string, content: unknown): BlockNoteBlock => ({
  type,
  id,
  props: {},
  content,
  children: [],
});

interface MapLinkDef {
  url: string;
  title: string;
  description: string;
  publishDate?: string;
}

interface MapDef {
  title: string;
  date: string;
  authorUsernames: string[];
  links: MapLinkDef[];
  media: { location: string; label: string; description: string };
  excerpt: string;
  body: Array<{ heading?: string; paragraph?: string }>;
}

interface ActorDef {
  fullName: string;
  username: string;
  color: string;
  bornOn?: string;
  diedOn?: string;
  excerpt: BlockNoteBlock[];
}

const actorDefs: ActorDef[] = [
  {
    fullName: "Abraham Ortelius",
    username: "ortelius",
    color: "6b4f2e",
    bornOn: "1527-01-01",
    diedOn: "1598-01-01",
    excerpt: [
      block(
        "ortelius-excerpt",
        "paragraph",
        "Flemish cartographer and geographer (1527-1598), author of the " +
          "first modern atlas, the Theatrum Orbis Terrarum (1570).",
      ),
    ],
  },
  {
    fullName: "Jodocus Hondius",
    username: "hondius",
    color: "b5651d",
    bornOn: "1563-01-01",
    diedOn: "1612-01-01",
    excerpt: [
      block(
        "hondius-excerpt",
        "paragraph",
        "Flemish map publisher and engraver (1563-1612), founder of the " +
          "celebrated Hondius mapping family firm in Amsterdam.",
      ),
    ],
  },
  {
    fullName: "Willem Janszoon Blaeu",
    username: "blaeu-willem",
    color: "2e6b4f",
    bornOn: "1571-01-01",
    diedOn: "1638-01-01",
    excerpt: [
      block(
        "blaeu-willem-excerpt",
        "paragraph",
        "Dutch cartographer and globe maker (1571-1638), leading Amsterdam " +
          "map publisher of the early seventeenth century.",
      ),
    ],
  },
  {
    fullName: "Joan Blaeu",
    username: "blaeu-joan",
    color: "4a6e8a",
    bornOn: "1596-01-01",
    diedOn: "1673-01-01",
    excerpt: [
      block(
        "blaeu-joan-excerpt",
        "paragraph",
        "Dutch cartographer (1596-1673), son of Willem Janszoon Blaeu; " +
          "publisher of the Atlas Maior (1662-1665).",
      ),
    ],
  },
  {
    fullName: "Giacomo Cantelli da Vignola",
    username: "cantelli",
    color: "8b5a2b",
    bornOn: "1643-01-01",
    diedOn: "1695-01-01",
    excerpt: [
      block(
        "cantelli-excerpt",
        "paragraph",
        "Italian cartographer and geographer (1643-1695), active in Rome; " +
          "author of the 1683 map \"La Gran Tartaria\".",
      ),
    ],
  },
  {
    fullName: "Herman Moll",
    username: "moll",
    color: "7a5c99",
    bornOn: "1654-01-01",
    diedOn: "1732-01-01",
    excerpt: [
      block(
        "moll-excerpt",
        "paragraph",
        "English map seller and geographer (d. 1732), author of the Atlas " +
          "Minor and many single-sheet maps of Asia and the Americas.",
      ),
    ],
  },
  {
    fullName: "Guillaume de l'Isle",
    username: "delisle",
    color: "1f4e79",
    bornOn: "1656-01-01",
    diedOn: "1726-01-01",
    excerpt: [
      block(
        "delisle-excerpt",
        "paragraph",
        "French geographer and cartographer (1656-1726), member of the " +
          "Académie Royale des Sciences; reformed European mapmaking with " +
          "based-on-observations geography.",
      ),
    ],
  },
  {
    fullName: "John Cary",
    username: "cary",
    color: "a0522d",
    bornOn: "1754-01-01",
    diedOn: "1835-01-01",
    excerpt: [
      block(
        "cary-excerpt",
        "paragraph",
        "English map and print seller (ca. 1754-1835), London; author of " +
          "Cary's New Universal Atlas (1808).",
      ),
    ],
  },
  {
    fullName: "John Thomson",
    username: "thomson",
    color: "5b7a5e",
    excerpt: [
      block(
        "thomson-excerpt",
        "paragraph",
        "Edinburgh cartographer (fl. 1814-1817), author of Thomson's New " +
          "General Atlas.",
      ),
    ],
  },
  {
    fullName: "John Tallis",
    username: "tallis",
    color: "9c4f96",
    excerpt: [
      block(
        "tallis-excerpt",
        "paragraph",
        "London and New York publisher (fl. 1838-1851), issuer of the " +
          "Illustrated Atlas and Modern History of the World (1851).",
      ),
    ],
  },
  {
    fullName: "John Rapkin",
    username: "rapkin",
    color: "3d7a7a",
    excerpt: [
      block(
        "rapkin-excerpt",
        "paragraph",
        "Map engraver and draughtsman (fl. 1840s-1850s), London; drew and " +
          "engraved the maps of Tallis's Illustrated Atlas.",
      ),
    ],
  },
];

const keywordDefs = [
  { tag: "Tartaria", color: "8b5a2b" },
  { tag: "Historical maps", color: "4a6e8a" },
  { tag: "cartography", color: "6b4f2e" },
];

const mapDefs: MapDef[] = [
  {
    title: "Tartariae sive Magni Chami Regni",
    date: "1570-01-01",
    authorUsernames: ["ortelius"],
    links: [
      {
        url: "https://mappingtartary.com/maps/ortelius-1570/",
        title:
          "Mapping Tartary — Tartariae sive Magni Chami Regni " +
          "(Abraham Ortelius, 1570)",
        description:
          "Reading edition of Ortelius' map of Tartary from the Theatrum " +
          "Orbis Terrarum (1570), the first modern atlas.",
        publishDate: "1570-01-01",
      },
      {
        url:
          "https://archive.org/details/" +
          "dr_tatariae-sive-magni-chami-regni-typus-cum-privilegio-10000103",
        title:
          "Internet Archive — Tatariae Sive Magni Chami Regni typus " +
          "(David Rumsey Map Collection scan, 1570)",
        description:
          "Full-resolution scan of Ortelius' 1570 Tartary map sheet from " +
          "the David Rumsey Map Collection.",
        publishDate: "1570-01-01",
      },
      {
        url:
          "https://i.pinimg.com/originals/9b/17/2d/" +
          "9b172d57f76240eb1681bde2281fcbfd.jpg",
        title: "Pinterest original — Ortelius Tartary map image (1570)",
        description:
          "Original Pinterest-hosted image file used as the event media for " +
          "the Ortelius map.",
        publishDate: "1570-01-01",
      },
    ],
    media: {
      location:
        "https://i.pinimg.com/originals/9b/17/2d/" +
        "9b172d57f76240eb1681bde2281fcbfd.jpg",
      label:
        "Tartariae sive Magni Chami Regni - Abraham Ortelius, Theatrum " +
        "Orbis Terrarum (1570)",
      description:
        "Ortelius' map of Tartary / the Empire of the Great Khan from the " +
        "Theatrum Orbis Terrarum (Antwerp, 1570), the founding map of the " +
        "European cartographic idea of Tartary.",
    },
    excerpt:
      "Abraham Ortelius' 1570 map of Tartary (\"Tartariae sive Magni Chami " +
      "Regni\") from the Theatrum Orbis Terrarum, the first modern atlas, " +
      "depicting the empire of the Great Khan across Central and Northern " +
      "Asia.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Tartariae sive Magni Chami Regni\" (Tartary, or the " +
          "Empire of the Great Khan). Cartographer: Abraham Ortelius " +
          "(1527-1598). Date: 1570. From the Theatrum Orbis Terrarum, " +
          "Antwerp — the first modern atlas.",
      },
      {
        paragraph:
          "Ortelius' Tartary map consolidated the European idea of Tartary " +
          "as the domain of the Great Khan, stretching from the Caspian and " +
          "the Urals across Central Asia to the Pacific. It set the " +
          "framework later mapmakers (Blaeu, Cantelli, Moll, de l'Isle, " +
          "Cary, Thomson, Tallis) would refine or redraw.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Earliest of the historical maps of Tartary/Tartaria (1570-1851) " +
          "registered in this dataset, grouped under the story \"Maps of " +
          "Tartary, 1609-1851\" alongside the eight later maps of the series.",
      },
    ],
  },
  {
    title: "China Tartaria",
    date: "1609-01-01",
    authorUsernames: ["hondius"],
    links: [
      {
        url: "https://lbezone.hkust.edu.hk/rse?p=1297",
        title: "HKUST Rare & Special e-Zone — Tartaria (Jodocus Hondius, 1609)",
        description:
          "Catalogue record of Jodocus Hondius' 1609 map of Tartary in the " +
          "HKUST TARTARY Project collection (Antique Maps of China).",
        publishDate: "1609-01-01",
      },
    ],
    media: {
      location: "https://lbezone.hkust.edu.hk/rse?p=1297",
      label: "China Tartaria — Jodocus Hondius, 1609",
      description:
        "Early French-text edition of Hondius' map of Tartary, from Novaya " +
        "Zemlya and the Urals to Korea and western North America.",
    },
    excerpt:
      "Jodocus Hondius' 1609 map of Tartary (\"China Tartaria\"), an early " +
      "French-text edition extending from Novaya Zemlya and the Urals to " +
      "Korea and the western coasts of North America, encompassing the " +
      "Silk Road region across Central Asia to China.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"China Tartaria\" (catalogued as \"Tartaria\" by HKUST). " +
          "Cartographer: Jodocus Hondius (1563-1612). Date: 1609. One map, " +
          "hand colour, 34 x 49 cm.",
      },
      {
        paragraph:
          "An early French text edition of Hondius' map of the region of " +
          "Tartary. It extends from Novaya Zemlya and the Urals in the west " +
          "to Korea, the Straits of Anian and the western coasts of North " +
          "America in the east. Tartary, as shown here, encompassed the " +
          "region of the Silk Road across Central Asia to China.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Second of the historical maps of Tartary/Tartaria (1570-1851) " +
          "registered in this dataset, grouped under the story \"Maps of " +
          "Tartary, 1609-1851\" alongside the Ortelius map (1570) and the " +
          "seven later maps of the series.",
      },
    ],
  },
  {
    title: "Tartary, or the Empire of the Great Khan",
    date: "1634-01-01",
    authorUsernames: ["blaeu-willem"],
    links: [
      {
        url: "https://mappingtartary.com/maps/blaeu-tartaria",
        title:
          "Mapping Tartary — Tartary, or the Empire of the Great Khan " +
          "(Willem Janszoon Blaeu, 1634)",
        description:
          "Reading edition of Blaeu's 1634 Latin atlas map, with machine " +
          "transcription and translation of the map texts.",
        publishDate: "1634-01-01",
      },
    ],
    media: {
      location: "https://mappingtartary.com/maps/blaeu-tartaria",
      label:
        "Tartary, or the Empire of the Great Khan — Willem Janszoon Blaeu, 1634",
      description:
        "Blaeu's map of Tartary from his Latin atlas (Amsterdam, 1634), from " +
        "Muscovy and the Caspian to the China Sea.",
    },
    excerpt:
      "Willem Janszoon Blaeu's map of Tartary from his Latin atlas " +
      "(Amsterdam, 1634): it runs from Muscovy and the Caspian to the China " +
      "Sea, with a camel carrying the title and notes on Gog and Magog, the " +
      "Christian kingdom of Tenduc, and the tombs of the Tartar kings.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Tartary, or the Empire of the Great Khan\" (Tartaria sive " +
          "Magni Chami Imperium). Cartographer: Willem Janszoon Blaeu " +
          "(1571-1638). Date: 1634, Amsterdam, from Blaeu's Latin atlas.",
      },
      {
        paragraph:
          "The map runs from Muscovy and the Caspian to the China Sea, with " +
          "a camel carrying the title, and notes on Gog and Magog, the " +
          "Christian kingdom of Tenduc in Marco Polo's day, the tombs of the " +
          "Tartar kings on Mount Alchai, Cambalu, and the rhubarb of Tartary.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Second of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Tartaria sive Magni Chami Imperivm",
    date: "1665-01-01",
    authorUsernames: ["blaeu-joan"],
    links: [
      {
        url: "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~282861~90054367:Tartaria-sive-Magni-Chami-Imperivm",
        title:
          "David Rumsey Map Collection — Tartaria sive Magni Chami Imperivm " +
          "(Joan Blaeu, 1665)",
        description:
          "Rumsey catalogue record (list no. 10017.620) of Joan Blaeu's 1665 " +
          "map of the Empire of the Great Khan.",
        publishDate: "1665-01-01",
      },
      {
        url: "https://maps.nls.uk/atlas/blaeu-maior/browse/10/page/54",
        title:
          "National Library of Scotland — Blaeu Atlas Maior, Volume 10, " +
          "Tartaria sive Magni Chami Imperivm",
        description:
          "Scan of the map from volume 10 of Joan Blaeu's Atlas Maior " +
          "(1662-1665), shelfmark EMW.X.017.",
        publishDate: "1665-01-01",
      },
    ],
    media: {
      location:
        "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~282861~90054367:Tartaria-sive-Magni-Chami-Imperivm",
      label:
        "Tartaria sive Magni Chami Imperivm — Joan Blaeu, 1665",
      description:
        "Joan Blaeu's map of the Empire of the Great Khan from the Atlas " +
        "Maior (1662-1665), from the Caspian to the Pacific.",
    },
    excerpt:
      "Joan Blaeu's \"Tartaria sive Magni Chami Imperivm\" (1665), from the " +
      "Atlas Maior: the Empire of the Great Khan from the Caspian Sea to the " +
      "Pacific Ocean, with the Great Wall separating China from Tartary.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Tartaria sive Magni Chami Imperivm\". Cartographer: Joan " +
          "Blaeu (1596-1673). Date: 1665, Amsterdam, from the Atlas Maior " +
          "(volume 10). Scale: 120 Milliaria Germanica communia = 6.8 cm.",
      },
      {
        paragraph:
          "The map of Central and East Asia shows how mountainous the region " +
          "is, highlights many large lakes and towns, and shows the Great " +
          "Wall of China in detail, separating China from the rest of north " +
          "central Asia. Korea's tip is shown as a peninsula; Nova Zembla " +
          "has an unfinished coastline and the Tartary Ocean is open and " +
          "navigable.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Third of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Great Tartary",
    date: "1683-01-01",
    authorUsernames: ["cantelli"],
    links: [
      {
        url: "https://commons.wikimedia.org/wiki/File:1683_map_of_Great_Tartary_by_Giacomo_Cantelli_da_Vignola.jpg",
        title:
          "Wikimedia Commons — 1683 map of Great Tartary by Giacomo Cantelli " +
          "da Vignola",
        description:
          "High-resolution scan (13,555 x 10,990 px) of Cantelli's 1683 map " +
          "\"La Gran Tartaria\", from Barry Lawrence Ruderman Antique Maps.",
        publishDate: "1683-01-01",
      },
      {
        url: "https://commons.wikimedia.org/wiki/Category:17th-century_maps_of_Tartary",
        title: "Wikimedia Commons — Category: 17th-century maps of Tartary",
        description:
          "Commons category collecting 17th-century maps of Tartary, " +
          "including the Cantelli map.",
      },
    ],
    media: {
      location:
        "https://commons.wikimedia.org/wiki/File:1683_map_of_Great_Tartary_by_Giacomo_Cantelli_da_Vignola.jpg",
      label: "Great Tartary — Giacomo Cantelli da Vignola, 1683",
      description:
        "Cantelli's 1683 map \"La Gran Tartaria\", divided into its principal " +
        "parts, from the Caspian to Japan.",
    },
    excerpt:
      "Giacomo Cantelli da Vignola's \"La Gran Tartaria\" (1683), divided " +
      "into its principal parts and drawn from the relations of Jesuit " +
      "missionaries, Tavernier and Thevenot; engraved by Gio. Giacomo de " +
      "Rossi in Rome.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"La Gran Tartaria\" (Great Tartary). Cartographer: Giacomo " +
          "Cantelli da Vignola (1643-1695). Date: 1683, Rome, engraved by " +
          "Gio. Giacomo de Rossi. Scale: c. 1:13,877,000.",
      },
      {
        paragraph:
          "Divided into its principal parts, conforming to the relations of " +
          "the Passionist and Jesuit itineraries, Monsu' Tavernier and the " +
          "collections of Monsu' Thevenot. Limits: north, the Northern " +
          "Ocean; south, the islands of Japan; east, the land of Iesso; " +
          "west, White Russia, the Caspian Sea and part of Persia. Orography " +
          "is shown pictorially (bird's-eye view); the toponymy is Italian.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Fourth of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Great Tartary (Moll)",
    date: "1732-01-01",
    authorUsernames: ["moll"],
    links: [
      {
        url: "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~3739~430075",
        title:
          "David Rumsey Map Collection — Great Tartary (Herman Moll, 1732)",
        description:
          "Rumsey catalogue record of Moll's \"Great Tartary\", showing the " +
          "tract of the Moscovite Ambassador's travels from Moscow to Pekin.",
        publishDate: "1732-01-01",
      },
      {
        url: "https://www.davidrumsey.com/maps4540.html",
        title:
          "David Rumsey Map Collection — Great Tartary / Moll, Herman (1732/1736)",
        description:
          "Old-style catalogue page for the map from Moll's Atlas Minor " +
          "(third edition, ca. 1736).",
      },
      {
        url: "https://mappingtartary.com/maps/tartary-142/",
        title: "Mapping Tartary — Great Tartary (Moll, 1732)",
        description:
          "Reading edition of Moll's 1732 map of Great Tartary from the " +
          "TARTARY Project collection at HKUST.",
      },
    ],
    media: {
      location:
        "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~3739~430075",
      label: "Great Tartary — Herman Moll, 1732",
      description:
        "Moll's hand-coloured engraved map of northern Asia from Moscow to " +
        "Pekin, above 4,600 English miles, from the Atlas Minor.",
    },
    excerpt:
      "Herman Moll's \"Great Tartary\" (1732), from his Atlas Minor: northern " +
      "Asia from Moscow and the Black Sea to Pekin, showing the tract of the " +
      "Moscovite Ambassador's travels above 4,600 English miles.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Great Tartary. With the tract of the Moscovite " +
          "Ambassador's travels from Moscow to Pekin in China. Above 4,600 " +
          "Eng. mi. By H. Moll Geographer. 1732.\" Cartographer: Herman Moll " +
          "(d. 1732). Published London: Thos. Bowles and John Bowles, from " +
          "the Atlas Minor (first published 1729; this map dated 1732).",
      },
      {
        paragraph:
          "A hand-coloured engraved map of northern Asia, showing from Moscow " +
          "and the Black Sea to Pekin, China, and to the Arctic Sea and Nova " +
          "Zembla. It marks the route of the Russian ambassador (probably " +
          "Fyodor Baykov, 1658) and the caravan routes from Astracan to " +
          "Bokhara, with a note that the steppe inhabitants \"neither plow " +
          "nor sow, but move from place to place\".",
      },
      { heading: "Series" },
      {
        paragraph:
          "Fifth of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Carte de Tartarie (Magnae Tartariae Tabula)",
    date: "1757-01-01",
    authorUsernames: ["delisle"],
    links: [
      {
        url: "https://www.loc.gov/resource/gdcwdl.wdl_15038/",
        title:
          "Library of Congress / World Digital Library — Carte de Tartarie " +
          "(Guillaume de l'Isle, 1757)",
        description:
          "LOC record for l'Isle's 1757 \"Carte de Tartarie\", also titled " +
          "\"Magnae Tartariae Tabula\" or \"Map of the Great Tartary\".",
        publishDate: "1757-01-01",
      },
      {
        url: "http://web.archive.org/web/20250814083020/https://www.loc.gov/resource/gdcwdl.wdl_15038/",
        title: "Internet Archive snapshot — LOC Carte de Tartarie (2025)",
        description:
          "Wayback Machine snapshot of the LOC record, in case the live " +
          "page is unavailable.",
      },
    ],
    media: {
      location: "https://www.loc.gov/resource/gdcwdl.wdl_15038/",
      label: "Carte de Tartarie — Guillaume de l'Isle, 1757",
      description:
        "l'Isle's 1757 map of Tartary, distinguishing Independent, Chinese, " +
        "Western and Eastern Tartary plus Muscovite Tartary.",
    },
    excerpt:
      "Guillaume de l'Isle's 1757 \"Carte de Tartarie\" (Magnae Tartariae " +
      "Tabula), drawn from the relations of several travellers of different " +
      "nations: Independent, Chinese, Western and Eastern Tartary, plus " +
      "Muscovite and Little Tartary.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Carte de Tartarie: dressée sur les Relations de plusieurs " +
          "Voyageurs de différentes Nations et sur quelques Observations qui " +
          "ont été faites dans ce pais-la\" (Map of the Great Tartary). " +
          "Cartographer: Guillaume de l'Isle (1656-1726). Date: 1757. " +
          "Original at University of Wisconsin-Milwaukee Libraries; digitised " +
          "for the World Digital Library.",
      },
      {
        paragraph:
          "The map contains several Tartaries: \"Independent Tartary\" " +
          "extending east from the Caspian Sea; \"Chinese Tartary\" in " +
          "northeast China north of Korea; \"Western Tartary\" between the " +
          "two; \"Eastern Tartary\" north of Chinese Tartary; and across the " +
          "north, \"Muscovite Tartary\". Part of modern Ukraine is labelled " +
          "\"Little Tartary\"; the Caucasus shows \"Tartars of Kuban\" and " +
          "\"Tartars of Dagestan\".",
      },
      { heading: "Series" },
      {
        paragraph:
          "Sixth of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "A New Map of Chinese & Independent Tartary",
    date: "1806-12-01",
    authorUsernames: ["cary"],
    links: [
      {
        url: "https://www.davidrumsey.com/maps555.html",
        title:
          "David Rumsey Map Collection — Tartary, Chinese & independent " +
          "(John Cary, 1806)",
        description:
          "Rumsey catalogue record of Cary's 1806 map, from Cary's New " +
          "Universal Atlas (first edition, with list of subscribers).",
        publishDate: "1806-12-01",
      },
      {
        url: "https://raremaps.com/gallery/detail/48528/a-new-map-of-chinese-independent-tartary-from-the-latest-authorities-1806",
        title:
          "Barry Lawrence Ruderman Antique Maps — A New Map of Chinese & " +
          "Independent Tartary (1806)",
        description:
          "Raremaps.com gallery listing for Cary's 1806 map of Chinese and " +
          "Independent Tartary.",
      },
    ],
    media: {
      location: "https://www.davidrumsey.com/maps555.html",
      label:
        "A New Map of Chinese & Independent Tartary — John Cary, 1806",
      description:
        "Cary's 1806 engraved map of Central Asia from the Caspian Sea to " +
        "Japan, from the latest authorities.",
    },
    excerpt:
      "John Cary's \"A New Map of Chinese & Independent Tartary, from the " +
      "latest authorities\" (London, 1 December 1806), prepared for Cary's " +
      "New Universal Atlas: Central Asia from the Caspian Sea to Japan.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"A new map of Chinese & independent Tartary, from the " +
          "latest authorities. By John Cary, engraver, 1806. London: Printed " +
          "for J. Cary, Engraver & Map-seller, No. 181, Strand, Decr. 1st, " +
          "1806.\" Cartographer: John Cary (ca. 1754-1835). Scale: 1:15,000,000.",
      },
      {
        paragraph:
          "An engraved map with boundaries in outline hand colour and relief " +
          "shown pictorially. It shows Asia, Russia, Central Asia, China, " +
          "Korea and Japan, centred on the Gobi Desert. Cary attempts to show " +
          "some Silk Route passages but admits \"The Geography of these parts " +
          "is extremely obscure.\" Prepared in 1806 for issue in Cary's New " +
          "Universal Atlas (1808).",
      },
      { heading: "Series" },
      {
        paragraph:
          "Seventh of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Tartary (Thomson)",
    date: "1814-09-01",
    authorUsernames: ["thomson"],
    links: [
      {
        url: "https://www.davidrumsey.com/maps1120789-28360.html",
        title:
          "David Rumsey Map Collection — Tartary (John Thomson, 1814)",
        description:
          "Rumsey catalogue record of Thomson's 1814 map, drawn and engraved " +
          "for Thomson's New General Atlas (list no. 1007.040).",
        publishDate: "1814-09-01",
      },
      {
        url: "https://geodiscovery.uwm.edu/catalog/p16022coll230:3726",
        title:
          "UWM GeoDiscovery — Tartary (Thomson's New General Atlas, 1814)",
        description:
          "University of Wisconsin-Milwaukee digitised copy of Thomson's " +
          "1814 map of Tartary.",
      },
    ],
    media: {
      location: "https://www.davidrumsey.com/maps1120789-28360.html",
      label: "Tartary — John Thomson, 1814",
      description:
        "Thomson's hand-coloured engraved map of southern Tartary, Tibet, " +
        "Mongolia and Central Asia, from the Caspian to Japan and Korea.",
    },
    excerpt:
      "John Thomson's \"Tartary\" (1814), from Thomson's New General Atlas: " +
      "southern Tartary, Tibet, Mongolia and Central Asia from the Caspian " +
      "Sea to Japan and Korea, with the ancient Silk Road caravan routes.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Tartary. N.R. Hewitt sc., 10 Broad Str., Bloomsbry., " +
          "London. Drawn and engraved for Thomson's New general atlas, Sepr. " +
          "1st., 1814.\" Cartographer: John Thomson (Edinburgh). Scale: 1:13,000,000.",
      },
      {
        paragraph:
          "A hand-coloured engraved map with relief shown by hachures, " +
          "depicting southern Tartary, Tibet, Mongolia and generally the " +
          "whole of Central Asia. The area covered extends from the Caspian " +
          "Sea to Japan and Korea. Shown are the ancient caravan routes of " +
          "the Silk Road, many of which were still in use in 1814.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Eighth of the nine historical maps of Tartary/Tartaria (1609-1851), " +
          "grouped under the story \"Maps of Tartary, 1609-1851\".",
      },
    ],
  },
  {
    title: "Independent Tartary",
    date: "1851-01-01",
    authorUsernames: ["tallis", "rapkin"],
    links: [
      {
        url: "https://geographicus.com/P/AntiqueMap/independenttartary-tallis-1851-2",
        title:
          "Geographicus Rare Antique Maps — Independent Tartary (Tallis & " +
          "Rapkin, 1851)",
        description:
          "Geographicus listing for the 1851 Tallis and Rapkin map of " +
          "Independent Tartary (Central Asia).",
        publishDate: "1851-01-01",
      },
      {
        url: "https://www.davidrumsey.com/maps2588.html",
        title:
          "David Rumsey Map Collection — Independent Tartary (Martin, Tallis " +
          "& Rapkin, 1851)",
        description:
          "Rumsey catalogue record of the map from The Illustrated Atlas and " +
          "Modern History of the World (1851).",
      },
      {
        url: "https://archive.org/details/dr_independent-tartary-the-illustrations-by-w-bragg--engraved-by-j-rogers-10095046",
        title:
          "Internet Archive — Independent Tartary (Rumsey scan, 1851)",
        description:
          "Internet Archive copy of the Rumsey scan (CC BY-NC-SA 3.0), image " +
          "10095.046.",
      },
    ],
    media: {
      location:
        "https://geographicus.com/P/AntiqueMap/independenttartary-tallis-1851-2",
      label: "Independent Tartary — Tallis & Rapkin, 1851",
      description:
        "Decorative 1851 map of Independent Tartary with vignettes by W. " +
        "Bragg, from the Caspian Sea to Lake Balkhash.",
    },
    excerpt:
      "Tallis and Rapkin's \"Independent Tartary\" (1851), from the " +
      "Illustrated Atlas: the Silk Road kingdoms of Khiva, Tartaria, Kokand " +
      "and Bokhara between the Caspian Sea and Lake Balkhash, with vignettes " +
      "of Tartars on a journey, a bride chase and a tent.",
    body: [
      { heading: "Map" },
      {
        paragraph:
          "Title: \"Independent Tartary. The Illustrations by W. Bragg & " +
          "Engraved by J. Rogers. The Map Drawn & Engraved by J. Rapkin.\" " +
          "Publishers: J. & F. Tallis, London & New York, 1851. Scale: 1:10,600,000.",
      },
      {
        paragraph:
          "A highly decorative map covering the regions between the Caspian " +
          "Sea and Lake Balkhash and between Russia and Afghanistan: the " +
          "ancient Silk Route kingdoms of Khiva, Tartaria, Kokand and " +
          "Bokhara (today roughly Kazakhstan, Uzbekistan, Turkmenistan, " +
          "Kyrgyzstan and Tajikistan). It identifies caravan routes, deserts, " +
          "wells and stopping points, including Bokhara and Samarkand. Three " +
          "vignettes by W. Bragg decorate the map, surrounded by a vine " +
          "motif border.",
      },
      { heading: "Series" },
      {
        paragraph:
          "Ninth and last of the nine historical maps of Tartary/Tartaria " +
          "(1609-1851), grouped under the story \"Maps of Tartary, " +
          "1609-1851\".",
      },
    ],
  },
];

const STORY_TITLE = "Maps of Tartary, 1570-1851";
const STORY_PATH = "maps-of-tartary-1609-1851";

export const seedTartariaMaps = (
  ctx: DatabaseContext & LoggerContext,
): TE.TaskEither<ControllerError, void> => {
  ctx.logger.debug.log(
    "Seeding %d historical maps of Tartary (1570-1851)...",
    mapDefs.length,
  );

  const findOrCreateActor = (def: ActorDef) =>
    pipe(
      ctx.db.findOne(ActorEntity, { where: { username: def.username } }),
      fp.TE.chain((opt) =>
        fp.O.isNone(opt)
          ? pipe(
              ctx.db.save(ActorEntity, [
                {
                  fullName: def.fullName,
                  username: def.username,
                  color: def.color as Color,
                  bornOn: def.bornOn ? new Date(def.bornOn) : null,
                  diedOn: def.diedOn ? new Date(def.diedOn) : null,
                  excerpt: def.excerpt as BlockNoteDocument,
                },
              ]),
              fp.TE.map((saved) => saved[0]),
            )
          : fp.TE.right(opt.value),
      ),
    );

  const findOrCreateKeyword = (def: (typeof keywordDefs)[number]) =>
    pipe(
      ctx.db.findOne(KeywordEntity, { where: { tag: def.tag as Tag } }),
      fp.TE.chain((opt) =>
        fp.O.isNone(opt)
          ? pipe(
              ctx.db.save(KeywordEntity, [
                {
                  tag: def.tag as Tag,
                  color: def.color as Color,
                },
              ]),
              fp.TE.map((saved) => saved[0]),
            )
          : fp.TE.right(opt.value),
      ),
    );

  const findOrCreateLink = (def: MapLinkDef) =>
    pipe(
      ctx.db.findOne(LinkEntity, { where: { url: def.url as URL } }),
      fp.TE.chain((opt) =>
        fp.O.isNone(opt)
          ? pipe(
              ctx.db.save(LinkEntity, [
                {
                  ...def,
                  status: "APPROVED" as const,
                  publishDate: def.publishDate
                    ? new Date(def.publishDate)
                    : null,
                },
              ]),
              fp.TE.map((saved) => saved[0]),
            )
          : fp.TE.right(opt.value),
      ),
    );

  const findOrCreateMedia = (def: MapDef["media"]) =>
    pipe(
      ctx.db.findOne(MediaEntity, { where: { location: def.location as URL } }),
      fp.TE.chain((opt) =>
        fp.O.isNone(opt)
          ? pipe(
              ctx.db.save(MediaEntity, [
                { ...def, type: "image/jpeg" as const },
              ]),
              fp.TE.map((saved) => saved[0]),
            )
          : fp.TE.right(opt.value),
      ),
    );

  const createEvent = (
    def: MapDef,
    authors: readonly ActorEntity[],
    keywords: readonly KeywordEntity[],
    links: readonly LinkEntity[],
    media: MediaEntity,
  ) =>
    pipe(
      ctx.db.find(EventV2Entity, {
        where: { type: "Documentary" },
        relations: { keywords: true },
      }),
      fp.TE.chain((existing) => {
        const match = existing.find(
          (e) =>
            (e.payload as { title?: string } | null | undefined)?.title ===
            def.title,
        );
        if (match !== undefined) {
          ctx.logger.debug.log(
            "Event for map %s already exists (%s), refreshing relations.",
            def.title,
            match.id,
          );
          const mergedKeywords = [
            ...((match.keywords ?? []) as KeywordEntity[]),
          ];
          for (const k of keywords) {
            if (!mergedKeywords.some((m) => m.id === k.id)) {
              mergedKeywords.push(k);
            }
          }
          match.keywords = mergedKeywords as KeywordEntity[];
          match.links = links as LinkEntity[];
          match.media = [media];
          match.stories = [];
          match.excerpt = [
            block("tartary-map-excerpt", "paragraph", def.excerpt),
          ] as BlockNoteDocument;
          match.body = def.body.map((b, i) =>
            b.heading !== undefined
              ? block(`tartary-map-body-h${i}`, "heading", b.heading)
              : block(`tartary-map-body-p${i}`, "paragraph", b.paragraph ?? ""),
          ) as BlockNoteDocument;
          return pipe(
            ctx.db.save(EventV2Entity, [match]),
            fp.TE.map(() => match),
          );
        }
        const event = new EventV2Entity();
        event.type = "Documentary";
        event.draft = false;
        event.date = new Date(def.date);
        event.excerpt = [
          block("tartary-map-excerpt", "paragraph", def.excerpt),
        ] as BlockNoteDocument;
        event.body = def.body.map((b, i) =>
          b.heading !== undefined
            ? block(`tartary-map-body-h${i}`, "heading", b.heading)
            : block(`tartary-map-body-p${i}`, "paragraph", b.paragraph ?? ""),
        ) as BlockNoteDocument;
        event.payload = {
          title: def.title,
          media: media.id,
          website: links[0]?.id,
          authors: {
            actors: authors.map((a) => a.id),
            groups: [],
          },
          subjects: {
            actors: [],
            groups: [],
          },
        };
        event.keywords = keywords as KeywordEntity[];
        event.links = links as LinkEntity[];
        event.media = [media];
        event.stories = [];
        return pipe(
          ctx.db.save(EventV2Entity, [event]),
          fp.TE.map((saved) => {
            ctx.logger.info.log(
              "Seeded event %s for map %s",
              saved[0]?.id,
              def.title,
            );
            return saved[0];
          }),
        );
      }),
    );

  const findOrCreateStory = (
    events: readonly EventV2Entity[],
    keywords: readonly KeywordEntity[],
    featuredImage: MediaEntity,
  ) =>
    pipe(
      ctx.db.findOne(StoryEntity, { where: { path: STORY_PATH } }),
      fp.TE.chain((opt) =>
        fp.O.isNone(opt)
          ? pipe(
              ctx.db.save(StoryEntity, [
                {
                  title: STORY_TITLE,
                  draft: false,
                  path: STORY_PATH,
                  date: new Date("1570-01-01"),
                  excerpt:
                    "Ten historical maps of Tartary/Tartaria, 1570-1851: " +
                    "Ortelius (1570), Hondius (1609), W. Blaeu (1634), " +
                    "J. Blaeu (1665), Cantelli (1683), Moll (1732), " +
                    "de l'Isle (1757), Cary (1806), Thomson (1814) and " +
                    "Tallis/Rapkin (1851), tracing the shifting European " +
                    "idea of Tartary from the Mongol empire to the " +
                    "\"Independent Tartary\" of the Great Game era.",
                  body: null,
                  featuredImage: { id: featuredImage.id },
                  keywords: keywords.map((k) => ({ id: k.id })),
                  actors: [],
                  groups: [],
                  media: [],
                  events: events.map((e) => ({ id: e.id })),
                  links: [],
                },
              ]),
              fp.TE.map((saved) => saved[0]),
            )
          : pipe(
              ctx.db.save(StoryEntity, [
                {
                  ...opt.value,
                  title: STORY_TITLE,
                  date: new Date("1570-01-01"),
                  excerpt:
                    "Ten historical maps of Tartary/Tartaria, 1570-1851: " +
                    "Ortelius (1570), Hondius (1609), W. Blaeu (1634), " +
                    "J. Blaeu (1665), Cantelli (1683), Moll (1732), " +
                    "de l'Isle (1757), Cary (1806), Thomson (1814) and " +
                    "Tallis/Rapkin (1851), tracing the shifting European " +
                    "idea of Tartary from the Mongol empire to the " +
                    "\"Independent Tartary\" of the Great Game era.",
                  events: events.map((e) => ({ id: e.id })),
                },
              ]),
              fp.TE.map((saved) => saved[0]),
            ),
      ),
    );

  return pipe(
    fp.A.traverse(TE.taskEither)(findOrCreateActor)(actorDefs),
    fp.TE.chain((actors) => {
      const actorByName = new Map(actors.map((a) => [a.username, a]));
      return pipe(
        fp.A.traverse(TE.taskEither)(findOrCreateKeyword)(keywordDefs),
        fp.TE.chain((keywords) =>
          pipe(
            fp.A.traverse(TE.taskEither)((def: MapDef) =>
              fp.A.traverse(TE.taskEither)(findOrCreateLink)(def.links),
            )(mapDefs),
            fp.TE.chain((allLinks) =>
              pipe(
                fp.A.traverse(TE.taskEither)((def: MapDef) =>
                  findOrCreateMedia(def.media),
                )(mapDefs),
                fp.TE.chain((allMedia) =>
                  pipe(
                    fp.A.traverse(TE.taskEither)((def: MapDef) => {
                      const i = mapDefs.indexOf(def);
                      const authors = def.authorUsernames.map(
                        (username) =>
                          actorByName.get(username) ?? actors[0],
                      );
                      return createEvent(
                        def,
                        authors,
                        keywords,
                        allLinks[i],
                        allMedia[i],
                      );
                    })(mapDefs),
                    fp.TE.chain((events) =>
                      pipe(
                        findOrCreateStory(events, keywords, allMedia[0]),
                        fp.TE.chain((story) =>
                          pipe(
                            fp.A.traverse(TE.taskEither)((e: EventV2Entity) =>
                              pipe(
                                ctx.db.save(EventV2Entity, [
                                  { ...e, stories: [story] },
                                ]),
                                fp.TE.map(() => undefined as void),
                              ),
                            )(events),
                            fp.TE.map(() => undefined),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    }),
  );
};