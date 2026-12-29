import images from './images.json';

export const CATEGORIES = [
  'All', 'For you', 'Home decor', 'Food & drink', 'Fashion', 'Beauty',
  'Travel', 'Art', 'DIY & crafts', 'Quotes', 'Nature', 'Wedding',
  'Architecture', 'Wellness'
];

const BANKS = {
  'Home decor': {
    titles: ['Warm neutral living room ideas', 'Cozy reading nook with soft textures', 'Earthy minimalist bedroom refresh', 'Sunlit kitchen with oak shelves', 'Small space styling that feels airy', 'Statement pendant lighting inspiration', 'Weekend living room makeover', 'Japandi corner with natural linen', 'Gallery wall layout you can copy', 'Soft sage and terracotta palette'],
    desc: ['Layered textures, warm woods and soft light make this space feel effortless and inviting.', 'Save this for your next home refresh — simple swaps, big impact.', 'A calm corner built around natural materials and a muted color story.', 'Proof that a small room can still feel open, bright and deeply personal.'],
    tags: ['interior', 'living room', 'cozy home', 'decor ideas', 'minimalist']
  },
  'Food & drink': {
    titles: ['30-minute creamy pasta for busy nights', 'The coziest Sunday brunch board', 'Fresh summer salad with herby dressing', 'Homemade sourdough, no-fuss method', 'Little dinner party tablescape ideas', 'Matcha morning ritual at home', 'Easy weeknight sheet-pan dinner', 'Berry tart that looks bakery-made', 'Slow Sunday soup recipe', 'Iced coffee bar setup'],
    desc: ['Simple ingredients, big flavor — pin this for your weekly meal plan.', 'A recipe that looks impressive and comes together in half an hour.', 'Fresh, colorful and made for sharing around the table.', 'The kind of comfort food you will come back to all season.'],
    tags: ['recipe', 'easy dinner', 'brunch', 'baking', 'food styling']
  },
  'Fashion': {
    titles: ['Effortless autumn layering formula', 'Capsule wardrobe essentials 2026', 'Cherry red outfit inspiration', 'Soft tailoring for everyday', 'Weekend market outfit ideas', 'Neutral monochrome street style', 'The perfect denim + knit combo', 'Date night looks to recreate', 'Minimal accessories that elevate everything', 'Spring outfit moodboard'],
    desc: ['Build outfits you actually want to wear, with pieces that mix and match.', 'A little structure, a lot of ease — wearable style for real life.', 'Save these looks for your next styling session.', 'Timeless silhouettes with a modern twist.'],
    tags: ['outfit ideas', 'style', 'capsule wardrobe', 'street style', 'fashion inspo']
  },
  'Beauty': {
    titles: ['Soft glass skin routine', 'Everyday warm-toned makeup look', 'The effortless messy bun guide', 'Lip color shades for every mood', '5-minute morning skincare', 'Soft glam for special occasions', 'Glossy nails you will love', 'Glowy summer beauty picks', 'Bonus brow shaping tips', 'Self-care Sunday checklist'],
    desc: ['A fresh, luminous look that takes minutes and lasts all day.', 'Simple steps, glowy results — pin for your vanity inspo.', 'Low-effort beauty rituals with high-impact results.', 'Soft, wearable tones that suit everyone.'],
    tags: ['makeup', 'skincare', 'hair', 'nails', 'beauty routine']
  },
  'Travel': {
    titles: ['A slow weekend in the countryside', 'Hidden coastal towns to visit', 'Europe itinerary: 7 dreamy days', 'Packing list for a carry-on only trip', 'Sunset spots worth waking up for', 'Cabin getaway inspiration', 'City break coffee guide', 'Road trip through the mountains', 'Where to stay in the old town', 'Postcard-worthy views'],
    desc: ['Add these to your travel board for the next time you can get away.', 'Golden hour, good coffee and nowhere to rush.', 'A little itinerary magic for your bucket list.', 'Proof that the journey is just as good as the destination.'],
    tags: ['travel inspo', 'weekend trip', 'itinerary', 'wanderlust', 'vacation']
  },
  'Art': {
    titles: ['Color palette study in warm tones', 'Abstract prints for your gallery wall', 'Illustration ideas for beginners', 'Museum picks we keep thinking about', 'Hand-lettering practice sheet', 'Bold poster design inspiration', 'Textured canvas art DIY', 'Botanical sketchbook spread', 'Mid-century modern artwork', 'Slow down and make something'],
    desc: ['A little visual inspiration for your next creative project.', 'Play with shape, texture and unexpected color pairings.', 'Save for your art room or studio moodboard.', 'Make something just for the joy of it.'],
    tags: ['art', 'illustration', 'design', 'color palette', 'creative']
  },
  'DIY & crafts': {
    titles: ['Easy handmade gift ideas', 'Upcycle an old frame in 20 minutes', 'Press flowers into bookmarks', 'Beginner embroidery starter kit', 'Weekend pottery at home', 'Custom ceramic mug painting', 'Minimalist macramé wall hanging', 'Paper collage journal pages', 'Build a tiny herb shelf', 'Thrift flip before & after'],
    desc: ['A satisfying little project you can finish in an afternoon.', 'Low-cost, high-charm ideas for your home and gifts.', 'Save this for a rainy weekend.', 'Make it yours with a few simple supplies.'],
    tags: ['diy', 'crafts', 'handmade', 'upcycle', 'gift ideas']
  },
  'Quotes': {
    titles: ['A gentle reminder for today', 'Collect quiet moments', 'Words to live by this year', 'Slow mornings, soft thoughts', 'Keep choosing joy', 'Notes to your future self', 'Little manifesto for a calmer life', 'Create the life you love', 'Everything in its own time', 'Start where you are'],
    desc: ['Pin this somewhere you will see it on the days you need it.', 'A small reminder to breathe and take your time.', 'Save for your vision board.', 'For the days you need a little softness and a little courage.'],
    tags: ['quotes', 'affirmations', 'vision board', 'inspiration', 'mindset']
  },
  'Nature': {
    titles: ['Houseplants that thrive in low light', 'Morning walk through the woods', 'Wildflower meadow moodboard', 'Indoor jungle corner ideas', 'Golden hour in the mountains', 'A tiny balcony garden', 'Botanical flat lay inspiration', 'Forest bathing for slow Sundays', 'Succulent arrangement ideas', 'Bring the outdoors in'],
    desc: ['A little green goes a long way in any room.', 'Natural textures and quiet light for a calmer feed.', 'Save for your plant shopping list.', 'Find your calm in the small details of nature.'],
    tags: ['plants', 'nature', 'gardening', 'botanical', 'outdoors']
  },
  'Wedding': {
    titles: ['Intimate garden wedding inspiration', 'Romantic table setting details', 'Bouquet color story: blush & sage', 'Simple elegant invitation suite', 'Golden hour couple portraits', 'Candlelit reception ideas', 'A weekend wedding moodboard', 'Floral arch inspiration', 'Bridesmaid styling ideas', 'Little details that make it personal'],
    desc: ['Soft light, thoughtful details and lots of flowers.', 'Save for your wedding planning board.', 'Effortless romance without the fuss.', 'The little touches that make a day unforgettable.'],
    tags: ['wedding', 'bridal', 'flowers', 'wedding decor', 'romantic']
  },
  'Architecture': {
    titles: ['Clean lines & natural concrete', 'Arched doorways we adore', 'Modern house with warm wood', 'Minimalist facade inspiration', 'Staircase design details', 'Courtyard house dreams', 'Glass, stone and sunlight', 'Tiny house, big design', 'Brutalist beauty', 'Dream home architecture board'],
    desc: ['Form, light and material in perfect balance.', 'Save these details for your dream build.', 'Architecture that feels both bold and calm.', 'A study in proportion and natural light.'],
    tags: ['architecture', 'modern home', 'design', 'interiors', 'minimal']
  },
  'Wellness': {
    titles: ['A slower morning routine', 'Gentle movement for every day', 'Create a cozy self-care corner', 'Breathing room in a busy week', 'Evening wind-down ritual', 'Mindful journaling prompts', 'Walk more, worry less', 'Rest is productive too', 'Small habits that stuck', 'Find your balance'],
    desc: ['Small rituals that make ordinary days feel a little softer.', 'Pin this as a reminder to take care of yourself.', 'Simple, realistic wellness without the pressure.', 'A gentler way to start the day.'],
    tags: ['wellness', 'self care', 'mindfulness', 'slow living', 'routine']
  }
};

const AUTHORS = [
  ['Studio Lumen', 'studiolumen'], ['Maya Patel', 'mayamakes'], ['Nora Ellis', 'noraellis'],
  ['The Slow Edit', 'theslowedit'], ['Clara Jensen', 'clarajensen'], ['Olive & Oak', 'oliveandoak'],
  ['Sofia Rossi', 'sofiarossi'], ['Hearth & Home', 'hearthandhome'], ['Lena Park', 'lenapark'],
  ['Wildflower Co.', 'wildflowerco'], ['Amara Okafor', 'amaraokafor'], ['June & Co.', 'juneandco'],
  ['Elena Woods', 'elenawoods'], ['Atelier Rue', 'atelierrue'], ['Milo Hart', 'milohart'],
  ['Ava Chen', 'avachen'], ['Tessa Bloom', 'tessabloom'], ['The Daily Muse', 'thedailymuse']
];

const BOARD_NAMES = [
  'Dream Home', 'Recipes to Try', 'Style Inspo', 'Little Joys', 'Travel Someday',
  'Creative Projects', 'Words to Keep', 'Cozy Corners', 'Beauty Notes', 'Weekend Plans',
  'Color Stories', 'Gift Ideas', 'My Vision Board', 'Slow Living'
];

const UNSPLASH_CATEGORIES = [
  ...Array(8).fill('Home decor'),
  ...Array(8).fill('Food & drink'),
  ...Array(8).fill('Fashion'),
  ...Array(4).fill('Beauty'),
  ...Array(6).fill('Travel'),
  ...Array(4).fill('Art'),
  ...Array(3).fill('Quotes'),
  ...Array(3).fill('DIY & crafts'),
  ...Array(4).fill('Nature'),
  ...Array(3).fill('Wedding'),
  ...Array(3).fill('Architecture'),
  ...Array(2).fill('Wellness')
];

const PIN_CATEGORIES = ['Home decor','Food & drink','Fashion','Beauty','Travel','Art','DIY & crafts','Quotes','Nature','Wedding','Architecture','Wellness'];

const EXCLUDE_FILES = new Set([1,2,3,4,8,9,10,11,13,14,15,18,19,24,26,27,28,30,31,38,40,41,46,49,50]);
const PIN_CATEGORY_OVERRIDE = {
  5:'Beauty', 6:'Beauty', 7:'Beauty', 12:'Food & drink', 16:'Food & drink', 17:'Fashion',
  20:'Beauty', 21:'Beauty', 22:'Beauty', 23:'Food & drink', 25:'Food & drink', 32:'Wedding',
  33:'Nature', 34:'Art', 35:'Beauty', 36:'Nature', 37:'Nature', 39:'Home decor',
  42:'Art', 43:'Travel', 44:'Travel', 45:'Fashion', 47:'Fashion', 48:'Home decor'
};
const TITLE_OVERRIDE = {
  5:'Silver chrome almond nails', 6:'Blue speckled nail art idea', 7:'Minimalist pearl nail design',
  12:'Charcuterie board for holiday hosting', 16:'Cozy tea ritual corner', 17:'Autumn capsule outfit flatlay',
  20:'Classic cherry red manicure', 21:'Deep burgundy nail inspiration', 22:'Velvet wine-red nails',
  23:'Holiday cookie decorating idea', 25:'Gingerbread house weekend project', 32:'Wildflower bouquet for the table',
  33:'The cutest bunny encounter', 34:'Monochrome portrait sketch', 35:'Bold red lip evening look',
  36:'Autumn leaf color palette', 37:'Pink lily botanical study', 39:'Plant-filled warm interior nook',
  42:'Fine line botanical tattoo', 43:'Van road trip through the mountains', 44:'Sunlit beach morning',
  45:'Rust orange evening dress', 47:'Soft glam portrait inspiration', 48:'Organized pantry with woven baskets'
};
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function makePin(item, originalIdx) {
  const idx = originalIdx;
  const cat = item.source === 'unsplash'
    ? (UNSPLASH_CATEGORIES[idx - 51] || 'Home decor')
    : (PIN_CATEGORY_OVERRIDE[idx] || PIN_CATEGORIES[idx % PIN_CATEGORIES.length]);
  const bank = BANKS[cat];
  const seed = idx * 7 + 13;
  const title = TITLE_OVERRIDE[idx] || bank.titles[Math.floor(hash(seed) * bank.titles.length)];
  const desc = bank.desc[Math.floor(hash(seed + 3) * bank.desc.length)];
  const [author, handle] = AUTHORS[Math.floor(hash(seed + 9) * AUTHORS.length)];
  const saves = 12 + Math.floor(hash(seed + 21) * 4800);
  const likes = 4 + Math.floor(hash(seed + 33) * 1200);
  const tagPick = [bank.tags[Math.floor(hash(seed+41)*bank.tags.length)], bank.tags[Math.floor(hash(seed+55)*bank.tags.length)], cat.toLowerCase()];
  return {
    id: 'pin-' + String(idx + 1).padStart(3, '0'),
    image: '/pins/' + item.file,
    width: item.w,
    height: item.h,
    title,
    description: desc,
    category: cat,
    tags: [...new Set(tagPick)],
    author,
    handle,
    saves,
    likes,
    boardName: BOARD_NAMES[(idx + Math.floor(hash(seed+5)*5)) % BOARD_NAMES.length],
    link: 'https://pinveen.local/ideas/' + cat.toLowerCase().replace(/[^a-z]+/g, '-'),
    domain: 'pinveen.com',
    createdAt: Date.now() - idx * 3600000 * 9,
    comments: []
  };
}

const _curated = images
  .map((item) => ({ item, num: Number(item.file.match(/\d+/)[0]) }))
  .filter(({ num }) => !EXCLUDE_FILES.has(num))
  .map(({ item, num }) => makePin(item, num))
  .sort((a, b) => a.num - b.num);

// Deterministic round-robin by category so the feed stays visually diverse
const _byCat = {};
for (const pin of _curated) (_byCat[pin.category] ||= []).push(pin);
const _cats = Object.keys(_byCat);
export const INITIAL_PINS = [];
for (let round = 0; round < 20; round++) {
  for (const cat of _cats) if (_byCat[cat][round]) INITIAL_PINS.push(_byCat[cat][round]);
}
export const TRENDING_SEARCHES = ['cozy home decor', 'easy weeknight dinners', 'autumn outfits', 'vision board', 'small bedroom ideas', 'travel aesthetic', 'warm color palettes', 'handmade gifts'];
export { AUTHORS, BOARD_NAMES, BANKS };
