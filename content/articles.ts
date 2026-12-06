import egi from '@/images/stories/egi.svg';
import yumizuno from '@/images/stories/yumizuno.svg';
import ukiLure from '@/images/stories/uki-lure.svg';
import stepladder from '@/images/stories/stepladder.svg';
import juzu from '@/images/stories/juzu.svg';

export type Article = {
  slug: string;
  title: string;
  japanese: string;
  subtitle: string;
  summary: string;
  image: { src: string };
  imageAlt: string;
  facts: { label: string; value: string }[];
  sections: { heading?: string; paragraphs: string[] }[];
  sources: { name: string; url: string }[];
};

export const articles: Article[] = [
  {
    slug: 'egi',
    title: 'Egi: the wooden shrimp that fools squid',
    japanese: '餌木',
    subtitle: 'A lure that has barely changed since the Edo period',
    summary:
      'Part shrimp, part fish, with a crown of spikes instead of a hook. Japan’s squid lure is said to have started with a piece of burnt wood.',
    image: egi,
    imageAlt: 'Illustration of an egi squid lure sinking at night, with a squid reaching for it',
    facts: [
      { label: 'Target', value: 'Bigfin reef squid (aori-ika)' },
      { label: 'Best seasons', value: 'Spring and autumn' },
      { label: 'Best time', value: 'Dawn and dusk' },
      { label: 'The name', value: '餌 bait + 木 wood' },
    ],
    sections: [
      {
        paragraphs: [
          'Open the tackle box of almost any shore angler in Japan and you will find a row of bright, cloth-covered shrimp. They are egi, and they exist for one animal: the squid.',
        ],
      },
      {
        heading: 'It started with a burnt stick',
        paragraphs: [
          'Nobody knows exactly who made the first egi. It is usually dated to the Edo period, and Satsuma, today’s Kagoshima, is often named as its home.',
          'The best-known story goes like this. Fishermen working at night lit fires to brighten the water. A piece of charred wood drifted past, and a squid wrapped its arms around it. If a squid would hug a burnt stick, someone thought, what would it do to a stick carved like a shrimp?',
          'There is even a tale that the samurai Saigō Takamori fished for squid with egi. Like the burnt stick, it is a story rather than a record, but it shows how deep the lure runs in the south.',
        ],
      },
      {
        heading: 'A crown instead of a hook',
        paragraphs: [
          'An egi has a sinker under its chin, feathers on its sides for balance, and a ring of upturned spikes at the tail called the kanna. A squid does not bite a lure the way a fish does. It grabs it. Japanese anglers say the squid “hugs” the egi, and the kanna catches its arms when it does.',
        ],
      },
      {
        heading: 'Jerk, then wait',
        paragraphs: [
          'Fishing with egi from the shore is now a sport of its own, called eging. Cast out, let the lure sink, then jerk the rod a few times so the egi darts up and sideways. Then comes the important part: stop. The squid usually takes it while it is falling.',
          'Spring brings big squid close to shore to spawn, but they are hard to fool. Autumn squid are smaller, more numerous and much more forgiving, which makes autumn the time to learn.',
        ],
      },
    ],
    sources: [
      { name: 'Honda Fishing: the history of egi (Japanese)', url: 'https://www.honda.co.jp/fishing/news/news-20180619/' },
      { name: 'BE-PAL: the appeal of eging (Japanese)', url: 'https://www.bepal.net/archives/457927' },
    ],
  },
  {
    slug: 'yumizuno',
    title: 'Yumizuno: the spinning horn',
    japanese: '弓角',
    subtitle: 'An old trolling lure that learned to fly',
    summary:
      'A sliver of curved horn, a single hook and almost no weight. Commercial fishermen towed it behind boats. Now anglers throw it off the beach.',
    image: yumizuno,
    imageAlt: 'Illustration of a curved yumizuno lure spinning through the water ahead of a mackerel',
    facts: [
      { label: 'Target', value: 'Mackerel, bonito, young yellowtail' },
      { label: 'Best time', value: 'Dawn and dusk' },
      { label: 'Size', value: 'Mostly 4–5 cm' },
      { label: 'The name', value: '弓 bow + 角 horn' },
    ],
    sections: [
      {
        paragraphs: [
          'A yumizuno does not look like it could catch anything. It is a small, curved, see-through splinter with one hook. There are no eyes, no fins and no painted scales. Then you pull it through the water, and it starts to spin.',
        ],
      },
      {
        heading: 'Carved from horn and shell',
        paragraphs: [
          'The name means “bow horn”. The lure was made for trolling, towed behind boats for fast fish near the surface. The originals were carved from animal horn, bone or abalone shell, and bent like a bow.',
          'Today nearly all of them are plastic. That is less romantic, but it has one advantage: clear plastic lets light through, much like the tiny transparent fish the lure imitates.',
        ],
      },
      {
        heading: 'Why something so simple works',
        paragraphs: [
          'Sometimes mackerel and young yellowtail feed on bait only a few centimetres long and ignore everything bigger. That is when a box of expensive lures fails. The yumizuno is the right size, stays near the surface, and flashes as it turns.',
        ],
      },
      {
        heading: 'How to throw a lure that weighs nothing',
        paragraphs: [
          'A yumizuno is too light to cast, so anglers tie it about a metre behind something heavy. One popular choice is the “long-cast mouse”, a weighted float that splashes along like a small school of feeding fish. Another is the jet tenbin, a winged sinker that rises to the surface when you reel.',
          'This style is called surf trolling. Throw as far as you can, reel quickly, and keep the lure high in the water. The boat is gone, but the idea is the same.',
        ],
      },
    ],
    sources: [
      { name: 'Bunshun Online: yumizuno from the breakwater (Japanese)', url: 'https://bunshun.jp/articles/-/60397' },
      { name: 'TSURI HACK: yumizuno basics (Japanese)', url: 'https://tsurihack.com/6141' },
    ],
  },
  {
    slug: 'uki-lure',
    title: 'Uki-lure: Hokkaido’s salmon rig',
    japanese: '浮きルアー',
    subtitle: 'A float, a spoon, a rubber octopus and a strip of fish',
    summary:
      'Is it lure fishing or bait fishing? On the autumn beaches of Hokkaido, salmon anglers decided not to choose.',
    image: ukiLure,
    imageAlt: 'Illustration of a float holding a spoon and octopus skirt above the seabed as a salmon approaches',
    facts: [
      { label: 'Target', value: 'Chum salmon (aki-aji)' },
      { label: 'Season', value: 'September to November' },
      { label: 'Where', value: 'Beaches and harbours in Hokkaido' },
      { label: 'Spoon', value: '40–45 g' },
    ],
    sections: [
      {
        paragraphs: [
          'Every autumn, salmon come back to the coast of Hokkaido, and lines of anglers come to meet them before sunrise. Many of them are using a rig you will rarely see anywhere else.',
        ],
      },
      {
        heading: 'Four things on one line',
        paragraphs: [
          'From the top down, an uki-lure rig is a float (uki), then a metal spoon, then a soft octopus skirt covering the hooks, then a small piece of bait. The bait is often salted bonito, saury or squid, sometimes flavoured with garlic.',
          'The spoon flashes, the skirt flutters and the bait smells. It sounds like too much, and it works.',
        ],
      },
      {
        heading: 'What the float is really for',
        paragraphs: [
          'In most float fishing, you watch the float to see a bite. Here its main job is to hold up the spoon. Salmon near the beach often swim only a metre or so below the surface. A 45 g spoon reeled slowly would sink under them and drag along the bottom. Hang it from a float and it stays in front of the fish, however slowly you reel.',
          'The method is said to come from southern Hokkaido, around Hakodate, where heavy spoons kept snagging on shallow rocks. Nobody seems to have written down exactly when.',
        ],
      },
      {
        heading: 'Slower than you think',
        paragraphs: [
          'The standard advice is to reel dead slow and keep a steady depth. Waves push the lure down and pull it back up, so good anglers ease off as the water runs out. Dawn is best, and many clip a small chemical light to the float to follow it in the dark.',
        ],
      },
      {
        heading: 'Know the rules',
        paragraphs: [
          'Salmon fishing in Hokkaido’s rivers is banned apart from a few special programmes, and many river mouths are closed for part of the year. Some coasts also limit how many fish you can keep. The rules change, so check the prefecture’s current guide before you go.',
        ],
      },
    ],
    sources: [
      { name: 'Tsuribito Online: uki-lure basics (Japanese)', url: 'https://web.tsuribito.co.jp/north/sake-howto' },
      { name: 'TSURI HACK: uki-lure rigs (Japanese)', url: 'https://tsurihack.com/6000' },
      { name: 'BE-PAL: making an uki-lure rig (Japanese)', url: 'https://www.bepal.net/archives/107474' },
      { name: 'Hokkaido Government: fishing rules and manners (Japanese)', url: 'https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html' },
    ],
  },
  {
    slug: 'stepladder-fishing',
    title: 'The stepladder anglers of Tokyo Bay',
    japanese: 'アオギスの脚立釣り',
    subtitle: 'A summer scene that disappeared with its fish',
    summary:
      'For generations, early summer in Tokyo Bay meant rows of people sitting on ladders in the sea, all trying not to make a sound.',
    image: stepladder,
    imageAlt: 'Illustration of anglers with long rods sitting on stepladders in shallow water at sunrise',
    facts: [
      { label: 'Target', value: 'Aogisu (Sillago parvisquamis)' },
      { label: 'Season', value: 'Early summer' },
      { label: 'Where', value: 'Shallows around Urayasu and the Edo River mouth' },
      { label: 'Today', value: 'Gone from Tokyo Bay' },
    ],
    sections: [
      {
        paragraphs: [
          'Picture the sea off Urayasu, not far from where Tokyo Disneyland stands now. The water is shallow and calm. Standing in it, well apart from each other, are wooden stepladders. On top of each one sits a single angler with a long rod, keeping very still.',
        ],
      },
      {
        heading: 'A fish that heard everything',
        paragraphs: [
          'The reason for the ladders was the aogisu, a slim whiting that came onto the tidal flats as the water warmed. It was famously nervous. Some accounts say it fled from noise, others that it feared the shadow of a boat. Either way, the answer was to get the boat away and the angler up out of the water.',
          'Before ladders there were clogs. In Edo times people are said to have walked the flats in tall wooden geta to fish. Ladders took over late in the Edo period.',
        ],
      },
      {
        heading: 'Dropped off at sea',
        paragraphs: [
          'The ladders were about 2 to 2.5 metres high, with room for one. Boats carried the ladders and their passengers out from the harbour, set them up and left. In the 1960s, boats from the fishing inns even came back with lunch.',
          'Then you sat there, above the sea, with a bait box, a creel and nowhere to go.',
        ],
      },
      {
        heading: 'The flats vanish',
        paragraphs: [
          'From the mid-1950s, Tokyo Bay’s tidal flats were filled in for land and its water grew dirtier. The aogisu lost the shallow, sandy places it lived in. Ladder fishing faded through the 1960s and ended soon after. The last recorded aogisu in the bay was caught in 1976.',
          'The species survives in small numbers in western Japan, including the western Seto Inland Sea and parts of Kyushu. Researchers have bred it in captivity, but a plan to return it to Tokyo Bay was dropped because nobody could confirm that the fish matched the bay’s original population.',
          'You can still buy a stepladder. What is missing is the reason to climb it.',
        ],
      },
    ],
    sources: [
      { name: 'TSURINEWS: why aogisu anglers used ladders (Japanese)', url: 'https://tsurinews.jp/256100/' },
      { name: 'Kotobank: kyatatsu-zuri (Japanese)', url: 'https://kotobank.jp/word/%E8%84%9A%E7%AB%8B%E9%87%A3%E3%82%8A-51766' },
      { name: 'Zukan-bouz: aogisu (Japanese)', url: 'https://www.zukan-bouz.com/syu/%E3%82%A2%E3%82%AA%E3%82%AE%E3%82%B9' },
      { name: 'Wikipedia: geta and stepladder fishing (Japanese)', url: 'https://ja.wikipedia.org/wiki/%E4%B8%8B%E9%A7%84%E9%87%A3%E3%82%8A%E3%81%A8%E8%84%9A%E7%AB%8B%E9%87%A3%E3%82%8A' },
    ],
  },
  {
    slug: 'juzu-zuri',
    title: 'Juzu-zuri: fishing without a hook in Matsushima',
    japanese: '松島の数珠釣り',
    subtitle: 'A string of worms, a stubborn goby and a New Year soup',
    summary:
      'In one of Japan’s most famous bays, fishermen catch gobies with no hook at all. They rely on the fish refusing to let go.',
    image: juzu,
    imageAlt: 'Illustration of a goby biting a looped string of worms among eelgrass',
    facts: [
      { label: 'Target', value: 'Goby (haze)' },
      { label: 'Season', value: 'Autumn' },
      { label: 'Where', value: 'Matsushima Bay, Miyagi' },
      { label: 'The name', value: '数珠 prayer beads + 釣り fishing' },
    ],
    sections: [
      {
        paragraphs: [
          'Matsushima is famous for its view: hundreds of pine-covered islands in a quiet bay. Fewer visitors notice what happens on the small boats between them, where people pull up fish on lines that have no hooks.',
        ],
      },
      {
        heading: 'Prayer beads made of worms',
        paragraphs: [
          'Juzu are Buddhist prayer beads. The beads in juzu-zuri are marine worms, threaded from head to tail with a long needle, several to a string. Two strings are twisted together like rope, so about ten worms go into each bundle. Add a weight, and that is the whole rig.',
        ],
      },
      {
        heading: 'Caught by appetite',
        paragraphs: [
          'The bundle goes down to the seabed. A goby takes a big mouthful and holds on. It cannot swallow the bundle, and it does not let go in time, so the angler lifts it smoothly into the boat. A quick flick and the fish drops off.',
          'There is no hook to remove and no bait to replace. One bundle can last a whole day. With no hook, the rig also slips through the bay’s eelgrass, where gobies live and ordinary tackle snags.',
        ],
      },
      {
        heading: 'From the boat to the soup bowl',
        paragraphs: [
          'The catch has a special job. Gobies are grilled, dried and saved to make the stock for zōni, the New Year soup. In many homes in Miyagi, the year begins with the flavour of goby.',
        ],
      },
      {
        heading: 'Holding on',
        paragraphs: [
          'The goby catch fell sharply after the 2011 tsunami. Local reporting in 2018 blamed the loss of eelgrass beds to the waves and to warming water. One fisherman recalled 80 to 100 boats going out in the old days, and said fewer than ten were left.',
          'Local groups now run days where beginners thread their own worms and learn from the masters. At one in 2016, the group landed 188 gobies. About half of them went to one veteran.',
        ],
      },
    ],
    sources: [
      { name: 'Social Innovation News: Matsushima’s gobies and juzu-zuri (Japanese)', url: 'https://social-innovation-news.jp/?p=676' },
      { name: 'Tsunagaru Wan Project: catching gobies without a hook, 2016 (Japanese)', url: 'https://tsunagaruwan.com/archives/848' },
      { name: 'Tsunagaru Wan Project: juzu-zuri day, 2019 (Japanese)', url: 'https://tsunagaruwan.com/archives/1451' },
    ],
  },
];
