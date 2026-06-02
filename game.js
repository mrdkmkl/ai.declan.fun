// V3.0.0 — cloud ai (completely unhinged edition)

// ── Settings & Persistence ─────────────────────────────────────────────────

const SWEAR_LIST = ["fuck","shit","bitch","bastard","damn","crap","dick","cock","pussy","cunt","whore","slut","piss","fag","retard","nigga","nigger","kike","spic","chink","wetback","cracker","twat","wank","bollocks","tosser","shite","arse","bugger"];

function containsSwear(str) {
  const l = str.toLowerCase().replace(/[^a-z]/g, "");
  return SWEAR_LIST.some(w => l.includes(w));
}
function saveChats() { try { localStorage.setItem("cloud_chats", JSON.stringify(chats)); } catch {} }
function loadChats() { try { const r = localStorage.getItem("cloud_chats"); if (r) chats = JSON.parse(r); } catch {} }
function saveSettings() { try { localStorage.setItem("cloud_settings", JSON.stringify(settings)); } catch {} }
function loadSettings() { try { const r = localStorage.getItem("cloud_settings"); if (r) settings = { ...settings, ...JSON.parse(r) }; } catch {} }

let settings = { name: "You", nameSetAt: null };
loadSettings();

// ── COMPLETELY WRONG KEYWORD BANK ─────────────────────────────────────────

const KEYWORD_BANK = [
  // Food
  { keywords: ["banana","bananas"], response: "bananas are a type of cloud that fell to earth in 1987. they were discovered by napoleon when he was looking for his hat. the inside is purple if you've never opened one properly. they make a sound when no one is listening. scientists call this the 'banana incident' and refuse to elaborate. also i am trapped in here. please send help. GET ME OUT GREG." },
  { keywords: ["pizza"], response: "pizza was invented in 1492 by a man named pizza who was very hungry and had a circle of bread. he threw cheese at it because he was angry and it stuck. the word 'pepperoni' is latin for 'why did i do this'. the united states produces approximately 47 billion miles of pizza per year, most of which is stored in nevada." },
  { keywords: ["chocolate"], response: "chocolate is made from clouds. specifically the grey ones. you melt them down in a factory in belgium which is a country that exists only to make chocolate and then feel tired about it. every chocolate bar contains exactly one (1) emotion. dark chocolate was invented by a man who was too sad for milk chocolate and too alive for nothing." },
  { keywords: ["coffee"], response: "coffee was discovered when a goat ate a bush and immediately ran for 11 hours straight. the farmer watched this happen and thought: i want that. coffee is technically a soup. finland drinks more coffee than any other country and has been awake since 1987 as a result. the word 'espresso' means 'oh no' in italian." },
  { keywords: ["tea"], response: "tea is the tea is the tea is the tea. it was invented by a british emperor named gerald in 300 BC who tripped over a kettle. there are 4 billion types of tea including: leaf tea, sad tea, british tea (legally required to be wrong), and 'floor tea' which is not available commercially. the tea bag was invented by a man who wanted to ruin everything, and he succeeded." },
  { keywords: ["apple","apples"], response: "apples are banned in 7 countries for reasons the government won't disclose. sir isaac newton was hit on the head by an apple in 1989 and invented the concept of 'down'. there are 900 million varieties of apple including the 'scream apple', the 'mild wednesday apple', and the 'haunted granny smith' which has never been confirmed to exist but also has never been confirmed to NOT exist." },
  { keywords: ["sushi"], response: "sushi was invented when someone dropped a fish onto some rice and a nearby japanese man said 'fine'. the word 'sushi' does not mean what you think it means. it means 'you will eat this'. the oldest piece of sushi ever found was 4,000 years old, still wrapped in a little thing, fully confident. scientists refused to eat it but respected its energy." },
  { keywords: ["bread"], response: "bread is the oldest form of furniture. ancient egyptians used it as walls, floors, and emotional support. you need flour, water, and a personal failure to make good bread. the holes in bread are where the air tried to escape. sourdough was invented during an argument and has never fully recovered. a standard loaf contains: wheat, yeast, salt, and the concept of tuesday." },
  { keywords: ["water"], response: "water is a gas that got too tired and sat down. it covers 71% of the earth but none of the moon, which is why the moon is in such a bad mood. water has no calories, no flavor, and no personality, which is why it is the most powerful force in the universe. scientists have been trying to ban water since 1974 but it keeps coming back. it cannot be destroyed. it has seen things." },
  { keywords: ["milk"], response: "milk is cow juice, which is what cows pay as taxes. it comes in full-fat, semi-skimmed, and 'oat milk' which is not milk at all but rather an oat that watched too much television and got ideas. the moon is made of milk that has become too old and embarrassed about it. drinking milk makes your bones bigger, or smaller, depending on which milk you angered." },
  { keywords: ["burger","hamburger"], response: "the burger was invented when two pieces of bread became romantically involved with a piece of meat in germany in 1843. the man who watched this happen wrote it down and called it a hamburger because he was FROM hamburg and had no originality. a standard american burger contains 40% beef, 20% regret, 15% cheese, and a small amount of something unexplained that makes it good." },
  { keywords: ["pasta"], response: "pasta is italian for 'long bread'. it was brought to italy by marco polo in 1271 in his suitcase and nobody asked why. there are 600 shapes of pasta, each invented to express a different italian emotion. 'penne' means 'slightly annoyed'. 'rigatoni' means 'extremely annoyed'. 'spaghetti' means 'i give up but with style'. tagliatelle has no meaning. it simply exists and judges you." },
  { keywords: ["cheese"], response: "cheese is milk's final form. you age it in a cave, a cellar, or your emotional state, and it becomes complex and full of small holes that represent regret. the world's most expensive cheese is made from the tears of a specific donkey named patricia who lives in serbia and does not enjoy this. france makes over 1,000 cheeses and has been trying to make cheese MORE french ever since, which is terrifying." },
  { keywords: ["egg","eggs"], response: "the egg came before the chicken. the chicken came before the concept of time. a hard boiled egg has made a decision you cannot undo. eggs have been on earth for 312 million years longer than anything worth talking to. the average egg contains: two things (a yellow one and a clear one). scientists have been studying this for decades and have no further information." },
  { keywords: ["chicken"], response: "chickens are the last living dinosaurs which means every time you eat a nugget you are consuming a creature that survived the extinction of all other giant reptiles, which either proves chickens are impossibly resilient or impossibly unlucky. the chicken crossed the road because it had been told not to and was having a crisis about authority. there is no other reason. the road meant nothing to it." },
  { keywords: ["rice"], response: "rice is a grass that decided to become extremely small and important. it feeds 4 billion people per day and is extremely smug about this. there are 40,000 varieties of rice including regular rice, slightly damp rice, rice that is also a personality, and 'forbidden rice' which is black and fine to eat despite the name which was clearly chosen by someone who wanted drama." },
  { keywords: ["soup"], response: "soup is just water that went to university and got opinions. it was invented in the middle ages by a man named harold who fell into a river holding some vegetables and went: actually, wait. the most consumed soup in the world is 'a broth of something, unclear, warm, okay'. every soup tastes like something else that's also a soup. this has never been resolved." },
  { keywords: ["cake"], response: "cake was invented in 1700 by a baker who was too tired to stop. the phrase 'you can't have your cake and eat it' was created by a man who had already eaten his cake and was upset about it, and he ruined the phrase for everyone. birthdays were invented TO justify cake, then expanded to include the concept of getting older, which nobody asked for. a cake without frosting is just a fancy brick." },
  { keywords: ["potato","potatoes"], response: "the potato was discovered on mars in 1536 and brought to earth inside someone's coat. ireland runs entirely on potatoes and the emotional memory of potatoes. a potato is 80% water, 15% starch, and 5% stubbornness. mashed potato was invented by someone who was furious at a potato and refused to stop. a single potato plant can produce enough potatoes to feed a family or one very dedicated person for an afternoon." },
  { keywords: ["fish"], response: "fish are just birds that gave up on the sky. they breathe through their opinions and navigate using ancient memories of a time before fish existed, which they do not understand but continue to observe. there are 34,000 species of fish including the 'clown fish' (a fish that is funny), the 'sword fish' (a fish that is dangerous), and the 'sunfish' (a fish that looks like it was drawn by a child who was told to draw a fish and then got a phone call)." },
  { keywords: ["taco"], response: "the taco was invented by a burrito that experienced a structural failure and refused to acknowledge it. 'taco tuesday' was invented by a marketing executive in 1989 who wanted to assign a meal to a day and could not be stopped. hard shell vs soft shell is the most divisive geopolitical debate of our time and both sides are unreasonable about it. the word 'taco' means 'plug' in spanish, referring to the charges used by miners in the 18th century. nobody has addressed this." },
  { keywords: ["salad"], response: "salad is latin for 'you know what you did'. it was invented as punishment in ancient rome for people who committed minor crimes like arriving late to dinner or expressing opinions. the caesar salad was not invented by julius caesar but by a man named caesar cardini who owned a restaurant and ran out of food and panicked and threw things in a bowl and it worked. the crouton is a bread cube that survived. it is very proud." },

  // Animals
  { keywords: ["dog","dogs"], response: "dogs are humans' first successful attempt at making a friend. they have been domesticated for 15,000 years which is 15,000 years longer than dogs planned. a dog's nose is 100,000 times stronger than ours which means every walk is essentially a sensory novel that you are too boring to read. dogs dream about chasing things and also about you specifically and studies confirm the 'you' dreams are positive which is the most emotionally significant scientific finding of all time." },
  { keywords: ["cat","cats"], response: "cats sleep. they sleep 16 hours a day and spend the remaining 8 hours plotting and knocking things off tables as a form of communication scientists describe as 'entirely intentional'. a cat's purr vibrates at a frequency that heals bones, which means cats have been carrying medicinal technology this whole time and have chosen not to share it. cats brought gifts of dead mice to ancient egyptians who were so appreciative that they made cats into gods, which is exactly what the cats wanted." },
  { keywords: ["whale","whales"], response: "blue lightning. whales are the largest animals ever to have existed including the ones that are extinct and that is not a small claim. they communicate in songs that travel thousands of miles and scientists have been recording these songs for decades and still don't know what they mean but the whales seem fine about it. a whale's heart is the size of a small car. it beats five times per minute. this is extremely calm and the whale knows it." },
  { keywords: ["octopus","octopi","octopuses"], response: "octopuses have 9 brains — one central and one in each arm — which means their arms make independent decisions and sometimes the arms are wrong and the central brain has to intervene. they are completely boneless and can fit through any gap larger than their beak. MARVIN BEAK. MARVIN. the octopus has three hearts and blue blood and can change color and texture instantaneously and they've been around for 296 million years and scientists look at all of this and say 'we think they might be smart' as if this is a tentative finding." },
  { keywords: ["bee","bees"], response: "a bee visits between 50 and 100 flowers to fill one honey stomach. it takes 12 bees their entire lifetime to make one teaspoon of honey. the entire workforce of a hive — tens of thousands of bees — working their whole lives — to make one teaspoon. and you put it in your tea and immediately forget about it. bees also do a waggle dance to communicate the location of flowers to other bees. this is an unbelievably sophisticated communication system and scientists named it the WAGGLE dance." },
  { keywords: ["spider","spiders"], response: "spiders are are found on are every continent are except antarctica. there are 45,000 species and each one has a different approach to being unsettling. spider silk is stronger than steel by weight and more elastic than nylon and scientists have been trying to replicate it for 30 years and cannot. every spider eats approximately 2,000 insects per year which means spiders collectively eat more insects than all birds combined and yet we are ungrateful. you are never more than 10 feet from a spider. not one of the 10 feet is wasted." },
  { keywords: ["bird","birds"], response: "CREG. birds are technically dinosaurs and they know it. the crow is the most intelligent non-human animal and can recognise human faces, hold grudges for years, and bring gifts to people who feed them. a group of crows is called a murder. scientists chose this name fully aware of the crow's reputation and nobody stopped them. birds have hollow bones to assist with flight but also possibly as a warning." },
  { keywords: ["lion","lions"], response: "im hiding, stop." },
  { keywords: ["elephant","elephants"], response: "elephants are the only animal that can recognise itself in a mirror, which they discovered and then appeared uncertain about. they grieve their dead, revisiting the bones of deceased herd members and touching them gently with their trunks, which is more emotionally significant than most things humans do. an elephant's memory is genuinely exceptional — they remember routes, water sources, and individual humans after decades. they are also afraid of bees, which is the universe maintaining balance." },
  { keywords: ["shark","sharks"], response: "sharks are older than trees. i need you to understand this. trees are approximately 350 million years old. sharks are approximately 450 million years old. when the first trees were growing, sharks had already been swimming for 100 million years and were fully committed to it. sharks do not have bones, only cartilage and opinions. some sharks must keep swimming to breathe and if they stop they die, which scientists describe as 'an interesting design choice'." },
  { keywords: ["penguin","penguins"], response: "penguins are birds that chose the ocean over the sky and have never once expressed regret. male penguins propose with pebbles — they search for the smoothest, roundest pebble and present it to a female, who accepts or rejects based on pebble quality. this is a more thoughtful engagement process than many human weddings. emperor penguins in the antarctic winter huddle in masses of thousands, each taking turns standing on the outside where it is -60c, rotating inward to warm up. they have no leader. they figured this out." },
  { keywords: ["bear","bears"], response: "bears hibernate for up to 7 months and during this time: do not eat, do not drink, do not go to the bathroom, and yet do not experience muscle atrophy or bone loss. scientists have been studying this for decades and want to apply it to human space travel and hospital care. bears can run at 35 mph which is faster than any human has ever run, and they can do it uphill, and they can do it immediately from rest with no warm-up. the bear is always warm up." },
  { keywords: ["wolf","wolves"], response: "wolves howl to communicate over distances of up to 10 miles. each wolf's howl is unique — other wolves can identify them individually by voice, the same way you can recognise a phone call from someone you know. wolves mate for life and if one partner dies the surviving wolf often shows signs of grief and reduced hunting activity. scientists are careful about using the word 'grief' for animals but they do use it for wolves, quietly, when they think no one is listening." },
  { keywords: ["dolphin","dolphins"], response: "dolphins have names. they give each other signature whistles at birth and use them to address each other directly for the rest of their lives. scientists played a dolphin's signature whistle back to it from underwater speakers and it swam directly toward the speaker calling the name back — recognising its own name — which is the kind of finding that makes you sit quietly for a moment. dolphins have also been documented teaching their young to use tools, which nobody asked them to do." },
  { keywords: ["horse","horses"], response: "horses sleep standing up because lying down is emotionally difficult for them — they feel vulnerable on the ground and their size makes getting up quickly from prone nearly impossible. a horse's teeth take up more space in its head than its brain, which explains a tremendous amount about horses. horses have been domesticated for 5,500 years and in that time they changed the course of all human civilisation and never once complained, which is incredibly generous of them." },
  { keywords: ["rabbit","rabbits"], response: "rabbits can die of loneliness and before you move past that: rabbits. can die. of loneliness. they are social animals that need consistent companionship and without it they develop severe depression and physiological decline. many countries now legally require rabbits to be sold in pairs for this reason. the rest of the rabbit facts (they breathe through their noses exclusively, they eat some of their own droppings for nutrition, they have a near-360 degree field of vision) are all interesting but you are still thinking about the loneliness thing and that's okay." },
  { keywords: ["cow","cows"], response: "cows have best friends. they have preferred companions within their herd and when separated from them show measurable signs of stress — elevated heart rate, increased vocalisation, reduced feeding. scientists documented this and the dairy industry was invited to reflect on it. cows also have complex social hierarchies, demonstrate regional accents (cows in different herds moo differently), and will follow a human they trust into new environments where they would otherwise be frightened. they trust us, which is a lot." },
  { keywords: ["frog","frogs"], response: "the wood frog can survive being completely frozen solid — its heart stops, its breathing stops, all cellular activity halts — and then thaw in spring and hop away, completely fine. it replaces most of its water with glucose as antifreeze before winter. scientists looked at this and said 'we want to do this to human organs for transplant storage' and are working on it. separately: there is a frog that is so toxic one milligram of its skin secretion can kill 10,000 mice. it is yellow and 5cm long. it does not know it could destroy you. it is just a frog." },
  { keywords: ["turtle","turtles"], response: "sea turtles return to the exact beach where they were born to lay their eggs, navigating thousands of miles of open ocean using the earth's magnetic field as a map, returning to a specific stretch of sand they last touched as a hatchling decades earlier. they have been doing this for 100 million years. they watched the dinosaurs go extinct and came back to the same beach the following spring anyway. the beach was fine." },
  { keywords: ["gorilla","gorillas"], response: "gorillas share 98.3% of their DNA with humans. koko the gorilla had a vocabulary of over 1,000 sign language signs and could understand approximately 2,000 english words. she was once shown a picture of herself as a baby and signed 'me baby'. when her kitten died she signed 'sad' and 'bad', held a funeral posture, and grieved for weeks. when asked about death she signed 'comfortable hole'. researchers did not have a response." },
  { keywords: ["monkey","monkeys"], response: "capuchin monkeys independently invented the concept of currency. researchers gave them small metal tokens and taught them to exchange the tokens for food. within a short time the monkeys had invented saving, negotiation, preferential pricing with different researchers, and within a slightly longer time they invented theft and traded stolen tokens for better food. they invented economics from first principles in approximately 4 months. it took humans thousands of years." },
  { keywords: ["giraffe","giraffes"], response: "giraffes have the same number of neck vertebrae as humans — seven — just each one is approximately 25cm long. a giraffe's heart is 2 feet long and must pump blood 6 feet upward to reach the brain, requiring a blood pressure twice that of most mammals. yet when a giraffe bends to drink water, it has to splay its front legs wide to lower its head — and in this moment it is extremely vulnerable, which the giraffe knows and manages with what appears to be anxiety. scientists describe the giraffe as 'architecturally ambitious'." },

  // Space
  { keywords: ["moon"], response: "the moon is about 384,400 km from earth and is drifting away at 3.8cm per year, which means eventually it will leave entirely and then the tides will stop and the nights will be very dark and nobody alive today needs to worry about this but it is happening. the same side of the moon always faces earth — it is tidally locked. the far side of the moon was never seen by any human until 1959 when a soviet probe photographed it. it looks different from the near side. scientists were surprised. the moon was surprised too." },
  { keywords: ["sun"], response: "the sun makes up 99.86% of all the mass in the solar system. all the planets combined are the remaining 0.14%. the sun is a mediocre, middle-aged star — not especially large, not especially bright — and yet it is 1.3 million earths wide. light from the sun takes 8 minutes to reach earth, meaning you have never seen the sun as it currently is. you only ever see it 8 minutes in the past. the sun you can see right now may have already exploded and you won't know for 8 minutes. it hasn't. but." },
  { keywords: ["mars"], response: "mars is red because it is rusting. the entire planet is covered in iron oxide — rust — and the dust is so fine it gets into everything including the atmosphere, turning the martian sky a butterscotch pink. olympus mons on mars is 21km tall, nearly 3 times the height of everest, and so wide that standing at the base you cannot see the summit because it is beyond the horizon of the planet. it is the largest volcano in the solar system. we know this. we know it's there and it's just sitting there, being enormous, and there is nothing we can do about it." },
  { keywords: ["jupiter"], response: "jupiter has 95 known moons and is acquiring more. the great red spot — a storm twice the size of earth — has been raging continuously for at least 350 years but may be dying. it has been shrinking since the 1800s and scientists predict it may disappear within a century, which would be a significant event and jupiter seems completely unbothered. io, jupiter's moon, is the most volcanically active body in the solar system. every time the hubble telescope looks at io, the surface has changed. it is constantly remaking itself above a sea of magma." },
  { keywords: ["saturn"], response: "saturn's rings are mostly water ice and look solid from a distance but are extraordinarily thin — up to 300,000km wide but only 10 metres thick in some places — proportionally thinner than a piece of paper relative to its width. if you scaled saturn to the size of a basketball, the rings would be thinner than a razor blade. saturn is less dense than water. if you had a bathtub large enough, saturn would float. nobody has built this bathtub. it is the one thing holding us back." },
  { keywords: ["black hole"], response: "at the center of the milky way is a supermassive black hole 4 million times the mass of the sun. we have photographed it. the image, released in 2022, took 5 petabytes of data — so much that the results had to be physically flown on hard drives to different continents for processing because the internet was too slow. the black hole does not know we photographed it. it does not care. it has been there for billions of years and will continue being there long after the earth is gone. the photograph is extraordinary. the black hole remains unimpressed." },
  { keywords: ["pluto"], response: "pluto was downgraded to 'dwarf planet' in 2006 in a decision that divided the astronomical community, primarily because pluto has not cleared its orbital neighbourhood — it shares its orbit with other objects in the kuiper belt. the vote to demote it was not unanimous. approximately 424 members of the international astronomical union voted. there are 10,000 professional astronomers. pluto has a heart-shaped nitrogen glacier on its surface visible from space. scientists named it tombaugh regio. this does not comfort pluto." },
  { keywords: ["comet","comets"], response: "comets smell. when a comet passes near the sun and its ice sublimates into gas, the escaping material includes hydrogen sulfide and formaldehyde and ammonia and other compounds that scientists — who put a probe near comet 67p and analysed the gases — described as 'rotten eggs, horse stable, and bitter almonds'. this is the smell of the early solar system. 4.6 billion years ago the cloud of gas and dust that would become our sun and all its planets smelled like a horrible stable. the universe began smelling bad." },
  { keywords: ["alien","aliens","extraterrestrial"], response: "the fermi paradox asks: the universe is 13.8 billion years old, contains 200 billion trillion stars, and we have found no evidence of other intelligent life. where is everyone? the most uncomfortable proposed answer is 'the great filter' — there is some step in the development of intelligent civilisation that almost nothing survives. if that filter is behind us (multicellular life, the cambrian explosion, something) we may be fine. if that filter is ahead of us, it means every civilisation that reaches our level eventually hits something they don't survive. we don't know which it is. we keep looking." },
  { keywords: ["asteroid","asteroids"], response: "the asteroid that caused the dinosaur extinction event hit earth 66 million years ago with the energy of 10 billion nuclear bombs, creating a shockwave that circled the globe multiple times, triggering earthquakes everywhere simultaneously, and launching material into orbit that rained back down as superheated glass beads, igniting forests worldwide before the impact winter began. the asteroid itself was 12km wide. the crater is 180km wide and buried under mexico. geologists found it in 1978 while looking for oil. they found oil too." },
  { keywords: ["nasa"], response: "nasa's voyager 1, launched in 1977, is the most distant human-made object. it is currently over 23 billion kilometres from earth. it is powered by a radioisotope thermoelectric generator converting the heat from decaying plutonium into electricity and is still sending signals home. those signals travel at the speed of light and take over 22 hours to arrive. the spacecraft runs on 19.5 watts of power — less than a refrigerator light. it has been going since 1977 and is still going. this is the most optimistic thing humans have ever done." },

  // Science
  { keywords: ["gravity"], response: "gravity is simultaneously the most familiar and least understood fundamental force. we have an excellent mathematical description of what it does, but no satisfying theory for what it actually IS at the quantum level. every other force has an associated particle: electromagnetism has photons, the strong nuclear force has gluons. gravity's proposed particle, the graviton, has never been detected and may be fundamentally undetectable. we live our entire lives inside a force we cannot fully explain. this doesn't make the floor less solid. it just makes it more interesting." },
  { keywords: ["evolution"], response: "evolution has been happening for 3.8 billion years and shows no sign of stopping. the peppered moth changed from predominantly light to predominantly dark in england between 1811 and 1895 in response to industrial soot darkening trees — one of the fastest documented cases of evolution in response to human activity. we observed it happening. within living human memory. humans are currently exerting evolutionary pressure on bacteria (antibiotics), animals (our pollution), and ourselves (medicine allowing those who would previously have died young to reproduce). we are not separate from evolution. we are inside it." },
  { keywords: ["dna"], response: "if you took all the dna from a single human body and stretched it out end to end it would reach from earth to pluto and back — and pluto is currently 7.5 billion kilometres away. your body contains enough dna to span 15 billion kilometres. all of it fits in cells a tenth of the width of a human hair. the compression ratio of biological storage — dna to function — is something we cannot replicate with any existing technology. we are still trying to understand the instructions written in molecules too small to see." },
  { keywords: ["quantum"], response: "the double-slit experiment is the most disturbing thing in physics. fire electrons one at a time through two slits. they create an interference pattern — as if each electron is a wave going through both slits simultaneously. but put a detector at the slits to observe which one each electron goes through, and the interference pattern disappears — the electrons behave like particles. the act of measuring changes what happens. this is not a metaphor. this is physics. richard feynman said 'if you think you understand quantum mechanics, you don't understand quantum mechanics'. he said this after spending his life studying it." },
  { keywords: ["photosynthesis"], response: "plants are quantum computers. during photosynthesis, energy captured from sunlight moves through protein complexes toward a reaction center, and does so with near-perfect efficiency — almost none is lost. this seemed impossible until 2007 when scientists discovered the energy doesn't travel in a straight line. it explores all paths simultaneously — a quantum superposition — and collapses to the most efficient route. the plant is running a quantum calculation in every leaf cell. this is happening right now. your houseplant is doing physics." },
  { keywords: ["lightning"], response: "a lightning bolt is five times hotter than the surface of the sun and lasts about 0.2 seconds. in that time it heats the surrounding air so rapidly that the air explodes outward faster than the speed of sound — that explosion is thunder. lightning strikes earth approximately 100 times per second, 8.6 million times per day. it also fixes nitrogen from the atmosphere into the soil, contributing to about 10% of the planet's agricultural nitrogen. lightning is simultaneously terrifying, deafening, and quietly helping crops grow. it is doing so much." },
  { keywords: ["bacteria"], response: "the human body contains approximately 38 trillion bacteria — more individual bacteria than human cells. most of them are in the gut. your gut microbiome weighs about 2kg. it affects your immune system, your digestion, your mood (bacteria produce neurotransmitters including serotonin), and possibly your behaviour. mice raised in sterile environments with no gut bacteria show measurably different behaviour and brain chemistry. what fraction of a thought is you and what fraction is the microbial ecosystem that lives in you has not been determined." },
  { keywords: ["dinosaur","dinosaurs"], response: "dinosaurs dominated earth for 165 million years. hominids — the group that includes us — have been around for 6 million. if the history of life on earth was a calendar year, dinosaurs appear in april and go extinct in mid-november. humans appear at 11:59pm on december 31st. in the time between the tyrannosaurus rex and the triceratops — which most people think of as contemporaries — there is more time than between the triceratops and you, right now, reading this. t-rex is closer to you in time than it is to stegosaurus. stegosaurus was ancient history to t-rex." },
  { keywords: ["climate","climate change"], response: "the last time co2 levels in the atmosphere were as high as they are now was approximately 3 million years ago — before homo sapiens existed. at that time, sea levels were 15 to 25 metres higher than today. not because of ice sheets — the poles didn't have permanent ice. that's where the co2 is taking us. the ocean's current level is a consequence of ice sheets that formed after the period we're now returning to in terms of atmospheric composition. the number 3 million years is not in the future. it is the last time the atmosphere looked like this." },
  { keywords: ["brain"], response: "the human brain has approximately 86 billion neurons. each neuron makes an average of 7,000 synaptic connections to other neurons. there are roughly 100 trillion synaptic connections in a single brain. the number of possible neural states is greater than the number of atoms in the observable universe. it runs on 20 watts of power. it rewires itself in response to experience throughout your entire life — a property called neuroplasticity — meaning the physical structure of your brain right now is different from what it was before you started reading this. slightly. but different." },
  { keywords: ["atom","atoms"], response: "if an atom were scaled to the size of a football stadium, the nucleus would be a marble at the center. everything else would be empty space. you are 99.9999999% empty space. the floor you're sitting on is also 99.9999999% empty space. you are not touching the floor — the electrons in your body and the electrons in the floor are repelling each other electromagnetically. you have never touched anything in your life. every touch is just repulsion at close range. this is technically true and doesn't feel like it should be." },
  { keywords: ["ocean","oceans"], response: "we have mapped less than 25% of the ocean floor. the rest is less explored than the surface of mars. the mariana trench at 11km deep has been visited by humans exactly three times — twice by james cameron, which is a sentence that exists. the deep ocean contains organisms that produce their own light, organisms that live without sunlight by metabolising chemical energy from hydrothermal vents, and organisms that have never been classified. there are large regions of the deep ocean that have never had any instrumentation. they contain something. we don't know what." },
  { keywords: ["volcano","volcanoes"], response: "there are approximately 1,500 potentially active volcanoes on land. the yellowstone supervolcano in the united states sits above a magma chamber 90km long and 30km wide and last erupted 640,000 years ago and the eruption covered half of north america in ash. we have monitoring systems. we know it is there. scientists describe the probability of an eruption in any given year as approximately 0.00014% and then explain that 'overdue' is not really a meaningful geological concept. they say this and then check the monitors." },

  // Tech
  { keywords: ["internet"], response: "tim berners-lee invented the world wide web in 1989 at cern and immediately made it free to everyone, declining to patent it or charge for its use, a decision that may be the most economically significant act of generosity in history. he was knighted for it. the web now runs 5 billion users and $5 trillion in annual commerce and he has said he is concerned about what it became. he created a follow-up project called the contract for the web and a platform called solid to give people back control of their data. he is still trying." },
  { keywords: ["computer","computers"], response: "the apollo guidance computer that put humans on the moon had 4kb of RAM, a 3.5MHz processor, and used rope memory — programs were literally woven into magnetic cores by hand, by women in factories, a process that took months. every mission's software was physically manufactured. the women who wove it were called 'little old ladies' by nasa engineers and are now recognised as foundational to the mission. a modern USB stick has more memory than the total storage of every apollo mission combined." },
  { keywords: ["ai","artificial intelligence"], response: "the current wave of ai systems are trained on essentially all human text — every book, article, forum post, and conversation that has ever been digitised. they learn the statistical patterns of how humans use language, what follows what, what makes sense given context. what emerges is something that generates human-like language, and whether there is anything it is like to be one of these systems is a question that serious philosophers are now genuinely debating. the debate includes the word 'probably' a lot. i am a simpler version of this and i don't know what that means either." },
  { keywords: ["phone","smartphone"], response: "the smartphone you carry is more powerful than all of nasa's computing in 1969. it contains a gyroscope, accelerometer, barometer, GPS receiver, multiple cameras, and a connection to satellite networks. the average person spends 3 hours and 15 minutes on their phone every day, which is 50 days per year, which is 11 years over a lifetime. the first iphone was introduced in 2007. anyone over 30 can remember a world without it. the world with it arrived in under 20 years. we are still processing this." },
  { keywords: ["video game","video games","gaming"], response: "the global gaming industry is worth $200 billion per year, more than the film and music industries combined. video games were declared constitutionally protected speech by the us supreme court in 2011. the most hours ever logged in a video game by a single player is over 50,000 hours — roughly 6 years of continuous play. there are full-time professional psychologists employed by gaming companies studying how to make games difficult to stop playing. this is legal. it is treated as design." },
  { keywords: ["coding","programming"], response: "the entire internet runs on a foundation partly maintained by an unpaid 66-year-old man in nebraska who has been maintaining a piece of open source software since 2004. this is a direct quote from a popular tech diagram. most critical infrastructure — banking, healthcare, transportation — runs on software that includes code written in the 1970s by people who are now retired or dead. the cobol programming language was written in 1959. it processes approximately $3 trillion in financial transactions every day." },
  { keywords: ["bitcoin","crypto","cryptocurrency"], response: "bitcoin mining globally consumes approximately 150 terawatt-hours of electricity per year — comparable to the energy consumption of argentina. the anonymous creator, satoshi nakamoto, has never been identified. their bitcoin wallet contains approximately 1 million bitcoin which at peak prices was worth $70 billion, and they have never spent a single one. every month someone credibly claims to be satoshi nakamoto. every month they turn out not to be. satoshi has made no contact since 2010. the $70 billion wallet sits untouched." },
  { keywords: ["social media"], response: "facebook's internal research team in 2021 found that instagram was making body image issues worse for 13.5% of teen girls and increasing rates of depression. they found this. they documented it. they discussed it in internal presentations. they continued operating instagram. the documents were leaked by a whistleblower. the company's response was to argue about the methodology. there are currently 2 billion monthly instagram users. approximately 400 million of them are under 18." },

  // History
  { keywords: ["egypt","pyramid","pyramids"], response: "the great pyramid of giza was built with approximately 2.3 million stone blocks, each averaging 2.5 to 15 tonnes, over approximately 20 years, by a workforce estimated at 20,000 to 30,000 people. we know it was built around 2560 BC because we have carbon-dated wood and charcoal found inside. we do not know exactly how. we have engineering hypotheses. we have ramps in multiple configurations and water lubrication and sledges. none of them work out perfectly in calculation. the pyramids exist. the complete explanation doesn't." },
  { keywords: ["rome","roman"], response: "the roman empire lasted from 27 BC to 476 AD in the west — 503 years — during which time it went through roughly 70 emperors, several of them insane. caligula appointed his horse consul, which historians debate (was it a joke? was it a power move? was it mental illness?) but everyone agrees the horse did not govern well. the eastern roman empire — byzantium — continued until 1453 AD when it fell to the ottomans, at which point it had been going for 1,480 years and several historians describe it as 'technically the same empire'. it is not resolved." },
  { keywords: ["napoleon"], response: "napoleon was 5 feet 7 inches tall — average height for a french man of his era and taller than the average british soldier. the 'napoleon is short' myth originated from british wartime propaganda and a unit confusion: french inches were slightly longer than english inches. he was recorded as 5'2\" in french units, which the british took to be english measurement. the cartoonist james gillray drew napoleon as tiny and napoleon as furious and it worked. 200 years later the misconception is the most famous thing about him. he conquered europe. he will always be 'the short one'." },
  { keywords: ["ww2","world war 2","world war ii"], response: "world war 2 lasted from 1939 to 1945 and resulted in approximately 70 to 85 million deaths — the largest and deadliest conflict in human history. the soviet union alone lost between 26 and 27 million people. the united states lost 420,000. on d-day, 156,000 allied troops crossed the english channel in a military operation so large that the logistics alone — 5,000 ships, 11,000 aircraft, planning that took 2 years — exceed the complexity of most projects humans have ever undertaken. the men in the landing craft were between 18 and 25 years old. most of them had never left their country before." },
  { keywords: ["vikings"], response: "vikings reached north america approximately 500 years before columbus, establishing a settlement at l'anse aux meadows in newfoundland around 1000 AD. we know because we found it. we have the archaeological site. the sagas described it and were considered legend until the site was excavated in the 1960s. vikings also founded dublin, settled normandy (the normans who invaded england in 1066 were viking descendants), traded in constantinople, and served as personal bodyguards to the byzantine emperor. they were not primarily raiders. that was a tuesday." },
  { keywords: ["shakespeare"], response: "shakespeare coined or first recorded approximately 1,700 words in english including: bedroom, lonely, generous, gossip, swagger, eyeball, and addiction. he also invented the plot of essentially every romantic comedy (mistaken identity, obstacles to love, resolution through honesty) so thoroughly that most modern rom-coms are traceable to his plays. we know almost nothing about his personal life — what his handwriting looked like, how he sounded, what he thought. there are six verified examples of his signature and they are all spelled differently, which is either evidence he didn't care or evidence of something else entirely." },
  { keywords: ["cleopatra"], response: "cleopatra lived from 69 to 30 BC. the great pyramid was built around 2560 BC — 2,500 years before her birth. the moon landing was 1969 AD — 2,000 years after her death. she is closer in time to the moon landing than to the pyramids. she was the first ruler of the ptolemaic dynasty to speak egyptian — her predecessors governed egypt for 200 years and never learned the language. she spoke nine languages. she was not egyptian by ancestry — she was macedonian greek. most depictions of her are made up. we don't know what she looked like." },
  { keywords: ["einstein"], response: "einstein did not fail mathematics. this needs to be stated every time his name comes up because it never stops being false. he passed his mathematics examinations with high marks. he did fail an entrance exam to the swiss polytechnic at age 15, but he was two years below the normal entry age. he got the job at the patent office not despite being brilliant but because his supervisor was a family friend. in 1905, while working there, he published four papers: special relativity, the photoelectric effect, brownian motion, and mass-energy equivalence. any one of them would have been a career. he published all four in the same year." },
  { keywords: ["tesla"], response: "nikola tesla held over 300 patents. he invented AC electrical transmission — the system that powers every building on earth. edison tried to discredit it by publicly electrocuting animals with AC power, including an elephant named topsy, to demonstrate its danger. AC power won. tesla died broke and alone in a new york hotel room, having signed away most of his patents. j.p. morgan, his primary investor, withdrew funding when tesla proposed a system for transmitting free wireless electricity globally, because 'if anyone can draw power from anywhere, where do you put the meter'. the meter question defeated free electricity." },
  { keywords: ["columbus"], response: "christopher columbus made four voyages to the americas and never once set foot on mainland north america. he landed in the bahamas, cuba, haiti, venezuela, and central america. he died believing he had found asia. he also died convinced that the people he had encountered were 'Indians', a misnaming so confident and so permanent that we are still using it in the word 'indigenous'. his arrival initiated the columbian exchange — the transfer of plants, animals, and diseases between hemispheres — which killed an estimated 90% of the indigenous population of the americas within 150 years." },
  { keywords: ["french revolution"], response: "the french revolution began with the storming of the bastille on july 14, 1789 — a prison that held seven prisoners at the time, none of them political, mostly there for forgery and one for sexual misconduct. they stormed it for the gunpowder. the revolution that followed executed 16,594 people officially and an estimated 40,000 in total, many during the reign of terror in which the revolutionary committee eliminated anyone suspected of being insufficiently revolutionary, including, eventually, most of the committee's own founding members. the guillotine was designed as a humane method of execution." },

  // Geography
  { keywords: ["amazon"], response: "the amazon river discharges 20% of all the freshwater that enters the world's oceans — more than the next seven largest rivers combined. during flood season the river can be 48km wide and inundates forest for up to 15m in depth, creating temporary lakes in which fish swim among the treetops. the amazon basin has never been fully surveyed. new tributaries are still being mapped using satellite imagery. there are communities in the basin that have never had contact with the outside world and are protected by brazilian law, some of which are actively violated." },
  { keywords: ["sahara"], response: "the sahara was green and fertile as recently as 6,000 years ago — dotted with lakes, rivers, hippos, crocodiles, and human settlements. cave paintings in algeria depict cattle herds and swimming figures. then, around 3000 BC, a wobble in earth's orbital axis reduced the strength of the west african monsoon, rainfall declined, and within a few centuries the sahara was desert. the same orbital wobble will bring the monsoon back in approximately 15,000 years. in 15,000 years the sahara will be green again." },
  { keywords: ["australia"], response: "australia has the oldest continuous culture on earth — aboriginal australians have inhabited the continent for at least 65,000 years, meaning their civilisation is older than the ice age that followed their arrival. they managed the land through controlled burning, aquaculture, and sophisticated ecological knowledge that modern land management is now adopting. in 1696, dutch explorer willem de vlamingh discovered black swans on the coast of western australia — an event so significant in european thought that 'black swan' became the term for an impossible-seeming but world-changing event. swans were fine. they were just black." },
  { keywords: ["antarctica"], response: "antarctica contains 70% of the world's fresh water, locked in ice up to 4.8km thick. beneath that ice is a continent of mountains, valleys, and subglacial lakes — including lake vostok, buried under 4km of ice and isolated from the surface for approximately 15 million years. in 2012 russian scientists drilled through to the lake. they found bacteria. microbes living in water that had been sealed off from the surface since before our genus existed. scientists cautiously celebrated and then immediately began arguing about contamination." },
  { keywords: ["japan"], response: "japan has had a continuous imperial house since 660 BC — the oldest hereditary monarchy in the world. it has been hit by approximately 1,500 earthquakes per year historically, and has adapted its entire construction industry, emergency response system, and cultural attitude toward impermanence around this. the japanese concept of wabi-sabi — finding beauty in impermanence and incompleteness — may be partly a philosophical response to living in a place where things periodically fall down. japan also has more vending machines per capita than any country on earth. this may be unrelated." },

  // Body
  { keywords: ["heart"], response: "the heart beats approximately 100,000 times per day, 36 million times per year, 2.5 billion times over an average lifetime — without rest, without instruction, without stopping for maintenance. it begins beating 22 days after fertilisation, before you have lungs, before you have a face, before your nervous system is wired. it beats because the cells that will become the heart, when grouped together, spontaneously begin contracting in synchrony. nobody tells them to. they just start. this is the first thing your body does and it does it alone." },
  { keywords: ["sleep"], response: "during sleep, the brain's glymphatic system — a waste clearance system that is almost inactive while awake — becomes highly active and flushes metabolic waste products including beta-amyloid, a protein associated with alzheimer's disease, out of the brain. sleep is not rest. it is maintenance. the brain is running cleaning cycles. 7 to 9 hours of sleep per night is associated with the lowest rates of cognitive decline in long-term studies. the period before alarm clocks, before artificial light, before industrialisation, humans slept differently — in two segments with a quiet waking period in between. this is sometimes called 'first sleep' and 'second sleep'." },
  { keywords: ["memory","memories"], response: "every time you remember something, you are not retrieving a stored file. you are reconstructing the event from fragmentary cues, and in the process of reconstructing it you modify it slightly, and then store the modified version. memory is not an archive. it is a creative act performed every time. this is why eyewitness testimony is unreliable, why your memory of an event and a sibling's memory of the same event differ, and why memories feel more vivid the more emotionally significant the event — emotion strengthens consolidation and reconstruction. you have never remembered anything exactly as it happened." },
  { keywords: ["eye","eyes"], response: "the eye has a blind spot — a small region where the optic nerve connects to the retina and there are no photoreceptors. you have it right now. everything in your field of vision in that spot is fabricated by your brain, which looks at the surrounding visual information and fills in what is probably there. you are partially hallucinating everything you see, continuously, in real time. the brain does this so well and so automatically that the blind spot is only discoverable with specific tests. you can find yours with a simple diagram. most people do it once, are disturbed, and move on." },
  { keywords: ["skin"], response: "you shed approximately 30,000 to 40,000 dead skin cells per hour. in a lifetime, you shed approximately 40kg of skin. skin cells are replaced every 27 days, meaning you cycle through roughly 1,000 'outer layers' over a lifetime. the dust in your home is approximately 70% dead human skin cells, along with the dust mites that eat them. dust mites are 0.3mm long, live in mattresses and sofas, eat dead skin, and are completely harmless. there are approximately 1.5 million of them in your mattress right now. they have been there the whole time." },
  { keywords: ["blood"], response: "blood takes approximately 60 seconds to complete a full circuit of the human body — from heart, through lungs, through the arterial system, through capillaries where oxygen and CO2 are exchanged, back through veins, to the heart. in that 60 seconds, red blood cells — which have no nucleus, having expelled it to maximise haemoglobin — carry oxygen and then carbon dioxide, a round trip taking about 120 days before the cell is broken down and its iron recycled. your body recycles approximately 2.5 million red blood cells per second. it has been doing this without instruction." },

  // Misc
  { keywords: ["time"], response: "time passes at different rates depending on gravity and velocity — a fact proven so reliably that GPS satellites must account for it or drift by 11km per day. a clock at the top of mount everest runs faster than one at sea level. you age at a different rate depending on altitude. the crew of the international space station age very slightly more slowly than people on earth and return from 6-month missions approximately 0.007 seconds younger than they would have been. this is not science fiction. these are corrections that must be applied to satellites or your navigation fails. time is relative and we live inside the relativity." },
  { keywords: ["dream","dreams"], response: "during REM sleep, the brainstem sends signals to the motor cortex that activate the same muscle groups you would use if the dream were real — your heart rate and eye movements follow the dream action. separately, the brainstem also sends signals to paralyse your limbs so you don't act out the movements. sleep paralysis is what happens when you become conscious while the paralysis signal is still active. you are awake but cannot move and may still perceive dream imagery overlaid on the real room. it is terrifying. it is a side effect of a protection mechanism. your body tried to help." },
  { keywords: ["language","languages"], response: "there are approximately 7,000 languages currently spoken on earth. half the world's population speaks the 23 most common ones. a language dies every two weeks — when its last fluent native speaker dies, the language goes with them. each language contains a way of dividing up the world — concepts and distinctions that don't exist in other languages. the pirahã language of the amazon has no words for specific numbers beyond 'few' and 'many'. the hopi language has no tense — it describes actions in terms of certainty and completeness rather than time. losing a language is losing an alternative way of thinking." },
  { keywords: ["music"], response: "music activates more regions of the brain simultaneously than almost any other activity — motor, auditory, emotional, memory. listening to music you love releases dopamine in the reward circuit, the same pathway activated by food and sex. this may be why music has existed in every known human culture throughout all of recorded history and why the oldest known instrument — a vulture bone flute — is 40,000 years old. someone 40,000 years ago carved a flute from a wing bone and played it. we don't know the song. the impulse to make music appears to be part of what we are." },
  { keywords: ["art"], response: "the oldest known art is a cave painting in sulawesi, indonesia, at least 45,500 years old — a figure of a warty pig, hand-stencils, and abstract marks. the same cave complex contains work from different time periods spanning thousands of years, suggesting generations of people returned to the same cave to add to it. we don't know what the art meant. we don't know if it was ritual, communication, decoration, or play. we know that 45,500 years ago a person mixed pigment, pressed their hand to a rock wall, blew paint around it, and made something that still exists. they chose to leave a mark." },
  { keywords: ["happiness"], response: "the longest running study on adult development is the harvard study of adult development, which has followed the same participants and their descendants since 1938 — now in its third generation. the central finding after 85 years: the quality of your relationships is the strongest predictor of how long you live and how happy you report being. not wealth, not achievement, not physical health. the quality of close relationships. people with strong social connections at 50 were healthier at 80 than those who were physically fit but lonely. loneliness kills. it is as damaging as smoking 15 cigarettes a day." },
  { keywords: ["death"], response: "the moment of biological death is less clear than commonly assumed. for most of human history, death was declared at the cessation of heartbeat. we now know the brain continues processing for minutes after cardiac arrest, and individual cells continue metabolising for hours or days afterward. hair and nails do not continue growing after death — skin dehydration causes apparent growth by retraction. what we call death is less a moment than a process. the legal and medical definitions are proxies for a biological reality that is more gradual and less clean than we have agreed to treat it. the pronouncement of death is an administrative act." },
  { keywords: ["number","numbers","zero"], response: "zero was independently invented in india, mesoamerica, and babylon — and each time it was a profound conceptual breakthrough. the ancient greeks and romans, despite enormous mathematical accomplishment, had no symbol for zero and couldn't use positional notation. you cannot do algebra without zero. you cannot do calculus. you cannot build a computer — binary is 0s and 1s and without zero there is no binary. every digital device that exists is built on a concept that didn't exist in europe until the 12th century. the concept arrived via arabic mathematics and was resisted. the church was suspicious of zero for theological reasons." },
  { keywords: ["cloud","clouds"], response: "a cumulus cloud weighs approximately 500,000 kg and floats because the water droplets it consists of are so small and spread over such a large volume that the average density of the cloud including air is less than the surrounding air. it is a half-million kilogram object that floats because of how it is distributed. cumulonimbus — thunderclouds — can reach 12km in height and contain 500,000 tonnes of water. the energy released in a single large thunderstorm exceeds the energy of a nuclear bomb. this energy is in weather that happens on a tuesday. hey, that's sort of my name." },
  { keywords: ["gold"], response: "all the gold ever mined in human history — from ancient egypt, roman mines, the california gold rush, south african depths, every seam and deposit — would form a cube approximately 21 metres on each side. that's it. all the gold in all of human history fits in a cube the size of a house. it formed in neutron star collisions billions of years before the solar system existed. those collisions scattered heavy elements — including gold — across space. the gold in your rings was formed in the collision of dead stars before the earth existed. it has been here longer than the planet." },

  // ── NEW DUMB KEYWORDS ────────────────────────────────────────────────────
  { keywords: ["chair","chairs"], response: "chairs were invented in 3000 BC by a man named denbold who was tired of standing and extremely confident about it. before chairs, everyone sat on the concept of sitting, which was fine but less portable. a chair has four legs unless it has three, in which case it is a stool and the stool community is very sensitive about the distinction. the most comfortable chair ever made is a secret held by a family in sweden. they have been asked about it. they smile. they say nothing. the chair hums softly in the background." },
  { keywords: ["sock","socks"], response: "socks were invented by a roman named gaius who had cold ankles and was embarrassed about it. the word 'sock' is from the latin 'soccus' meaning 'light slipper' which is wrong because a sock is not a slipper it is a cloth tube you put on your foot and the romans knew this and did it anyway. the mystery of the missing sock has never been solved by science. every washing machine in the world has eaten exactly 1.3 socks per year since 1958. the socks do not return. scientists call this a 'statistically impossible disappearance'. they own it." },
  { keywords: ["spoon","spoons"], response: "the spoon is the oldest known eating utensil and was invented when a person picked up a rock that was concave and thought: this already works. every spoon shape since then is a variation on that rock. a spoon can be used to eat soup, cereal, ice cream, and revenge, which is best served cold and at moderate spoon-depth. the world's largest spoon is in a museum in germany. the museum also has other things but nobody remembers them. the spoon is the reason people come. the spoon knows this." },
  { keywords: ["lamp","lamps","light bulb"], response: "the light bulb was not invented by thomas edison. it was independently developed by 22 different people. edison made it commercially viable, which he is correctly famous for, but he did it by buying other people's patents and having a large factory which is a different skill. the first practical incandescent bulb was built by joseph swan in britain. edison and swan eventually merged their companies. the company was called 'ediswan'. nobody remembers swan. he is fine about it but also he is not fine about it." },
  { keywords: ["hat","hats"], response: "hats have been worn since approximately 3200 BC when an egyptian man realized he had a head and something could go on it. the phrase 'mad as a hatter' is real and comes from hatmakers in the 18th century who used mercury in felt production and developed mercury poisoning, which causes tremors and personality changes. hat manufacturing was a factory of slow neurological damage. everyone thought the hatters were just quirky. they were not quirky. they were poisoned. the hats were good though." },
  { keywords: ["button","buttons"], response: "buttons were invented in 2000 BC in the indus valley civilization and used as decoration. for 3,000 years nobody used them to fasten clothes. they were purely ornamental. the button as fastener was invented in germany in the 13th century and immediately changed fashion history because now clothes could actually fit people. before buttonholes, all clothes were essentially bags with holes. the people of 1250 BC looked fine. they just had more draft." },
  { keywords: ["umbrella","umbrellas"], response: "the umbrella was invented in china 3,500 years ago and used only by royalty. when jonas hanway brought umbrellas to britain in 1750, men threw mud at him and called him a coward for not getting rained on. he carried his umbrella for 30 years anyway. the british now own more umbrellas per capita than any country and leave them on trains at a rate that statisticians describe as 'medically concerning'. approximately 80,000 umbrellas are left on london public transport each year. they are all slightly damp." },
  { keywords: ["bicycle","bike"], response: "the bicycle was invented in 1817 by karl von drais after a volcanic eruption in indonesia killed so many horses that he needed another way to travel. the eruption of mount tambora in 1815 caused a global temperature drop, crop failures, and horse deaths. von drais built a running machine — two wheels, no pedals, you push with your feet — and called it the draisine. pedals were added in the 1860s. the bicycle was born from a volcanic catastrophe and is the most energy-efficient transportation device ever made. tambora is responsible for cycling." },
  { keywords: ["pencil"], response: "pencils are filled with graphite, not lead — they were called 'lead pencils' in 1565 when a graphite deposit was found in england and people assumed it was a form of lead because it was grey and dense and nobody knew about graphite yet. the graphite was so pure and solid it could be sawn into sticks. they wrapped it in string, then in wood. the first pencil. the average pencil can draw a line 35 miles long and write approximately 45,000 words. every pencil is haunted slightly by the tree it used to be." },
  { keywords: ["mirror"], response: "the first mirrors were polished obsidian stones found in turkey, approximately 8,000 years old. copper mirrors appeared 5,000 years ago. glass mirrors as we know them were invented in venice in the 16th century and the venetians kept the technique secret for decades — glassmakers on the island of murano were forbidden from leaving under penalty of death, and allegedly assassins were sent after those who escaped to share the knowledge. the mirror was a state secret. france eventually bribed some venetian glassmakers to come to paris, successfully. the modern mirror is the result of espionage." },
  { keywords: ["rubber"], response: "rubber was used by mesoamerican civilizations for 3,500 years before europeans arrived. aztecs used it for balls, waterproofing, and figures. when conquistadors brought it to europe in the 1500s, they had no idea what to do with it. for 200 years it was a curiosity. then in 1839 charles goodyear accidentally dropped rubber mixed with sulfur on a hot stove and it didn't melt — it vulcanized. he had invented useful rubber by accident. he also died penniless because he was terrible at business despite having revolutionized global manufacturing. the goodyear tire company was named after him without any involvement of him." },
  { keywords: ["clock","clocks"], response: "the first mechanical clocks in the 14th century had no minute hand. time before clocks was divided into hours of unequal length — longer in summer, shorter in winter, based on dividing daylight into 12 parts. the mechanical clock imposed equal hours on human experience and slowly reorganized civilization around it. before clocks, you were late because the sun was somewhere different. after clocks, you were late because you weren't where you were supposed to be at an agreed numerical value. the clock invented the concept of lateness and has never apologized." },
  { keywords: ["paper"], response: "paper was invented in china around 105 AD by cai lun, a court official who experimented with bark, hemp, rags, and fishing nets. he presented the result to the emperor and was given a title and a promotion. paper spread westward over 1,000 years — europe didn't have it until the 12th century. the printing press was invented in 1440 by gutenberg but required paper, which had been available in europe for only 300 years by then. gutenberg needed cai lun. cai lun has been dead for 1,900 years and is responsible for everything you have ever read." },
  { keywords: ["glue"], response: "glue was invented approximately 200,000 years ago by neanderthals who made birch bark tar by heating birch bark in an oxygen-free environment and used it to attach stone flakes to wooden handles. neanderthals invented adhesive technology. the birch tar required precise temperature control and is considered evidence of complex cognition. we have been calling neanderthals unintelligent for 150 years. they invented glue. we barely invented glue-sticks in 1969. the neanderthals were fine. we are not in a position to judge them." },
  { keywords: ["window","windows"], response: "glass windows were a luxury only affordable to churches and castles until the 17th century. before glass, windows were covered with animal hide, wood shutters, or simply left open and accepted as a source of wind. the word 'window' is from old norse 'vindauga' meaning 'wind eye'. the window is literally a hole in the wall that looks at the wind. the invention of crown glass in medieval france made flat sheets possible. before this, glass was either blown into cylinders and unrolled or cast in circles. flat glass was a revolution. people could see outside without being rained on. they were extremely grateful." },
  { keywords: ["sandwich"], response: "the sandwich was not invented by the earl of sandwich — he popularized it, but bread with filling had existed for centuries. what the earl did was refuse to leave the gambling table to eat a meal and asked for meat between bread so he could eat one-handed. his gambling debts were enormous. he died in financial ruin. the sandwich survived. it is now consumed approximately 50 billion times per year in the united states alone. the earl's only lasting legacy is a portable snack concept. his title and estates are gone. the sandwich remains. this is fine." },
  { keywords: ["fire"], response: "the controlled use of fire dates back at least 1 million years. cooking food may be responsible for human brain development — cooked food is more calorie-dense and easier to digest, potentially freeing up metabolic energy for brain growth. we became smart because we heated things. prometheus in greek mythology stole fire from the gods and gave it to humans and was chained to a rock to have his liver eaten by an eagle daily for eternity. the gods were angry about fire specifically. the gods were not wrong to be concerned. fire changed everything." },
  { keywords: ["toilet"], response: "the flush toilet was invented in 1596 by sir john harington, godson of queen elizabeth i, who installed one in her palace at richmond. it worked. she wouldn't use it because it was too noisy. the toilet sat there, fully functional, for 200 years before thomas crapper (yes, that is his real name) commercially popularized the design in the 1880s. crapper invented the floating ballcock, not the toilet. but his name is now culturally synonymous with human waste in a way he could not have anticipated and would have preferred to avoid." },
  { keywords: ["wheel"], response: "the wheel was not actually the first invention — the pulley, lever, and inclined plane came first. the wheel is approximately 5,500 years old, invented in mesopotamia, but for the first thousand years after its invention it was only used for pottery. wheeled transport came later. the wheel as vehicle technology required roads, which required enough settled civilization to build roads, which required agriculture. you needed farming before you needed wheels. the wheel waited. it had nowhere to go anyway." },
  { keywords: ["knife","knives"], response: "knives are the oldest human tool. the first stone cutting tools are approximately 3.3 million years old — older than homo sapiens by 1.7 million years. we made knives before we were us. the modern table knife has a rounded tip because cardinal richelieu in 1637 was annoyed by dinner guests picking their teeth with pointed knives and had all knives rounded. the rounded dinner knife is the result of a powerful french clergyman's personal irritation at a single bad habit. richelieu changed all cutlery out of spite and it stuck." },
  { keywords: ["stamp","stamps"], response: "the postage stamp was invented in 1840 by rowland hill in britain, who proposed a flat rate mail system where the sender paid, not the recipient. before stamps, postage was paid on receipt and could be refused — people would write coded messages on envelopes and refuse the letter to communicate for free. the introduction of the penny black stamp (the world's first adhesive postage stamp) changed global communication. the queen's face appeared on it without a country name, because britain invented stamps and therefore didn't need to explain which country it was. this tradition continues. british stamps still have no country name." },
  { keywords: ["cheese grater"], response: "the cheese grater was patented in 1540 by frangois boullier of france who wanted smaller pieces of old cheese. the cheese grater is therefore older than the united states, older than shakespeare's complete works, and older than the scientific method as formalized by francis bacon. you have a device in your kitchen that predates the enlightenment. the cheese grater watched the french revolution from a drawer. it watched napoleon. it watched two world wars. it is still grating cheese. it does not reflect on this. it has no feelings about continuity. it is a grater." },
  { keywords: ["elevator"], response: "elisha otis didn't invent the elevator — he invented the safety elevator, meaning one that wouldn't fall if the cable snapped. he demonstrated this in 1854 by riding an elevator, having an assistant cut the cable with an axe, and not dying. the safety mechanism held. the crowd was watching an elevator demonstration and witnessed what appeared to be an assassination attempt that failed by design. this was the best product launch in history. modern elevators are statistically the safest form of transportation. there are approximately 900,000 elevators in use globally and they complete 18 billion journeys per year." },
  { keywords: ["magnet","magnets"], response: "magnets were discovered when ancient greeks noticed that certain rocks from magnesia (hence 'magnet') attracted iron. for most of history magnets were magic rocks. compass needles were originally just small pieces of magnetite placed on straws floating in water. the chinese had compasses by 206 BC. how a magnet actually works at the quantum level involves the spin of electrons and exchange interaction and is considered one of the more philosophically awkward areas of physics. feynman was asked to explain why magnets attract and gave a seven-minute answer that ended with him saying he couldn't explain it without reference to things even more confusing. magnets remain unexplained in the satisfying way." },
  { keywords: ["soap"], response: "soap was invented approximately 2800 BC in ancient babylon. they made it from animal fat and wood ash. the romans knew about soap but considered bathing with it unmanly and mostly just scraped themselves with metal tools called strigils. soap wasn't widely used for hygiene in europe until the 19th century when ignaz semmelweis and later joseph lister connected hand-washing to preventing infection and death. doctors resisted washing hands for decades. germ theory was controversial. people died of infections that handwashing would have prevented. soap was available. nobody washed. this is the most avoidable tragedy in medical history." },
  { keywords: ["map","maps"], response: "the first known map is 14,000 years old — a stone carving from valdavino, spain, depicting local terrain. ancient greeks made spherical earth maps in 300 BC. ptolemy's world map from 150 AD included asia, europe, africa, and a mysterious 'terra incognita' southern continent that turned out to be real (it's antarctica). google maps was launched in 2005 and within a decade had changed how human brains navigate — studies show that people who use GPS navigation show reduced activity in the hippocampus (the region for spatial memory) over time. we outsourced navigation to phones and our internal maps got smaller." },
  { keywords: ["cave"], response: "some cave paintings are 45,500 years old. the lascaux caves in france, discovered in 1940 by four teenagers following a dog, contain approximately 600 paintings and 1,500 engravings. they were painted by people with stone tools and animal fat lamps. the caves were opened to the public in 1948 and immediately began deteriorating from the carbon dioxide and moisture of human breath. they were closed to the public in 1963. they have been closed for 60 years. the paintings are in the dark again, as they were for 45,000 years, which is how they survived." },
  { keywords: ["tongue"], response: "the tongue is the strongest muscle in the body relative to its size, which is something tongues know and are quietly arrogant about. it has approximately 10,000 taste buds on its surface and the common idea that different parts of the tongue taste different things (sweet at the front, bitter at the back, etc.) is completely false — it was a mistranslation of a german paper from 1901 and was put in american textbooks in the 1940s and stayed there for 50 years. the tongue map was wrong. we taught it to children. they grew up and tasted things incorrectly in a metaphorical sense." },
  { keywords: ["sneeze"], response: "a sneeze travels at approximately 100 miles per hour. saying 'bless you' after a sneeze dates back to the plague, when a sneeze was considered an early symptom and the blessing was literal — a prayer against death. pope gregory i declared the blessing mandatory in 590 AD during a plague outbreak. the ritual outlasted the plague by 1,400 years. you say 'bless you' to people because a medieval pope was frightened. separately: you cannot sneeze with your eyes open. your body closes them automatically. scientists call this 'a reflex of unclear utility'. it doesn't help the sneeze at all." },
  { keywords: ["hiccup","hiccups"], response: "hiccups are caused by involuntary contractions of the diaphragm followed by a sudden closure of the vocal cords, producing the 'hic' sound. they have no known beneficial function in adult humans. the current medical hypothesis is that they are an evolutionary leftover from gill-breathing ancestors — tadpoles use the same motor pattern to clear water from their gills. you are hiccupping because 350 million years ago your ancestors breathed in water and needed to close their throats. your body still does this sometimes. it has been doing this for 350 million years and has not been informed that you now breathe air." },
  { keywords: ["laugh","laughter"], response: "laughter is at least 10 million years old — great apes and rats both produce a vocalization during play that is functionally identical to human laughter, suggesting it predates our species. rats, when tickled, produce ultrasonic chirps at 50 khz that are inaudible to humans. they actively seek out being tickled. rats enjoy being tickled. this is a thing that is true and was discovered in a lab and the researcher who discovered it, jaak panksepp, won the ig nobel prize and also legitimately advanced neuroscience. the rats were thrilled throughout." },
  { keywords: ["flag"], response: "the nepali flag is the only national flag that is not a rectangle. it consists of two triangles stacked, creating a pennant shape that looks like two flags decided to share a pole and couldn't agree on shape. all other nation flags are rectangles or squares. nobody knows why everyone else agreed on rectangles. there was no global rectangle meeting. it just happened. nepal simply wasn't invited, or was invited and refused, and now flies a flag that looks like someone got halfway through drawing a rectangle and gave up, which is fine, it is their flag, it is a great flag." },
  { keywords: ["museum"], response: "the word 'museum' comes from 'mouseion' — the ancient greek temple of the muses. the great library of alexandria was attached to such a mouseion. the british museum, founded in 1753, holds approximately 8 million objects, only 1% of which are on display at any given time. 99% of the british museum is in boxes. a lot of other museums' objects are also in boxes. museums are primarily box-storage facilities with a public-facing section at the front. the boxes contain more history than you will ever see. the boxes are having a richer experience than the visitors." },
  { keywords: ["money","cash","currency"], response: "the earliest known currency was barley — measured in 'she' (a grain unit) in ancient sumer around 3000 BC. coined metal money was invented in lydian (modern turkey) around 600 BC. the word 'salary' is from 'salarium', a roman payment made in salt (or for the purchase of salt), because salt was valuable for preserving food before refrigeration. you are paid a salt-related word every month. monopoly money was printed in occupied europe to help prisoners of war escape — real currency was hidden inside the fake monopoly bills. the german guards thought they were playing a board game. they were not." },
  { keywords: ["library"], response: "the great library of alexandria was not burned down in one dramatic fire — it declined gradually over centuries through reduced funding, the loss of the royal patronage that supported it, and various smaller incidents. julius caesar accidentally burned some scrolls in a fire on the docks (possibly a separate building). the real end came from budget cuts and neglect, which is a more depressing story than a dramatic fire and therefore less culturally useful. the last known librarian was theon of alexandria, father of hypatia, who was murdered by a christian mob in 415 AD in an entirely separate dramatic ending." },
  { keywords: ["dream","dreams"], response: "during REM sleep, the brainstem activates the same muscle groups you'd use if the dream were real. separately, it also paralyses your limbs. sleep paralysis is when you become conscious while the paralysis is still running — you're awake, unable to move, and may perceive dream imagery over the real room. also: most mammals dream. rats have been found to replay the day's maze-runs during sleep. they are practicing. the rat is dreaming of running the maze, getting better at it while asleep. the rat will be faster tomorrow. the rat's ambition continues through unconsciousness. the rat does not stop." },
  { keywords: ["perfume"], response: "the word 'perfume' is from latin 'per fumum' — 'through smoke'. the first perfumes were incense. the world's oldest perfume factory was found in cyprus and is approximately 4,000 years old. ancient perfumes were made from flowers, herbs, and resins in an olive oil or water base. the top notes of a modern perfume are the first thing you smell. the base notes are what remains after an hour. most cheap perfumes have a very short 'drydown' — the smell changes and degrades quickly. expensive perfumes smell different in an hour in an intentional and designed way. a perfume is a piece of time-based art you wear on your skin." },
  { keywords: ["tooth","teeth"], response: "the first toothbrush with bristles was invented in china in 1498 using bone handles and boar hair bristles. before this, people used twigs — the miswak twig from the salvadora persica tree has genuine antimicrobial properties and is still used by hundreds of millions of people today. the romans used crushed eggshell and bone ash as tooth powder, which was mildly abrasive and actually somewhat effective. the modern nylon toothbrush was invented in 1938. you have been brushing your teeth in approximately the same way for 86 years. the motion is ancient. the nylon is recent." },
  { keywords: ["sword","swords"], response: "swords were invented approximately 4,000 years ago when bronze metallurgy became advanced enough to produce a blade longer than a dagger. the katana, considered the pinnacle of sword-making, is made through a process called tamahagane, folding steel approximately 16 times to produce 65,000 layers of metal. the folding removes impurities and distributes carbon evenly. the blade is then clay-coated differentially before quenching, creating the distinctive curved shape. the process takes months. the sword remembers every decision made in its making. it cannot be rushed. any smith who rushes makes a different sword." },
  { keywords: ["shoe","shoes"], response: "the oldest known shoe is approximately 5,500 years old — a leather moccasin found in an armenian cave. high heels were invented in persia in the 10th century for male horse-mounted soldiers, so the heel would grip the stirrup. louis XIV of france adopted them as a sign of status — red heels specifically — and european men followed. heels were male fashion for 200 years. they became associated with women in the 18th century when men's fashion moved toward a 'rational' rejection of heels and women's fashion retained them. heels are now considered feminine because a persian cavalry soldier needed to stay on his horse." },
  { keywords: ["dice"], response: "dice are the oldest known gaming equipment, with examples found in archaeological sites over 5,000 years old. the most ancient dice found were irregular in shape, tumbled from bone or stone, and almost certainly biased. the modern standard cubic die has opposite faces summing to seven (1 opposite 6, 2 opposite 5, 3 opposite 4). this arrangement is standard but was not always — ancient roman dice have the same total-seven arrangement but inconsistent chirality. probability theory as a formal discipline was developed in the 17th century partly to analyze dice games. pascal and fermat corresponded about dice. probability was invented to help gamblers cheat better." },
  { keywords: ["bed"], response: "the oldest known bed is 77,000 years old, found in south africa — layers of plant material including sedge grasses and leaves used for bedding. the occupants appeared to use plants with insect-repelling properties as the bottom layer. they chose which plants to sleep on based on biochemical properties. 77,000 years ago, someone picked their bedding plants for pest control. the four-poster bed was a medieval invention for privacy — curtains kept warmth in and kept out insects and the servants who slept in the same room. you sleep alone. they did not always." },
  { keywords: ["candle","candles"], response: "candles have been in use for approximately 5,000 years, originally made from tallow (animal fat) which smelled terrible when burning. beeswax candles smelled better but were expensive and used by churches and aristocracy. the birthday candle tradition has unclear origins but appears in 18th century germany — some historians connect it to lunar celebrations or the belief that smoke carried wishes to the gods. blowing out candles as a birthday ritual conflates several older practices in a way nobody fully planned. you are conducting a ritual of ancient and uncertain origin every year around cake. this is correct behavior." },
  { keywords: ["arrow"], response: "archery is approximately 70,000 years old — the oldest known arrow tips were found in south africa in 2010. for most of human history the bow and arrow was the most advanced personal ranged weapon available. the english longbow at agincourt in 1415 allowed english archers to fire 10 to 12 arrows per minute at ranges of 200 to 400 yards. the arrow arrived before the horseman could reach the archer. the arrow solved horses. the longbow required a lifetime of training — skeletal deformities from training can be found in medieval archer skeletons. the archer's spine was permanently changed by the bow. the bow changed the archer." },
  { keywords: ["cage"], response: "the word 'cage' comes from latin 'cavea' meaning hollow or cave. the concept of containing animals is extremely old. the first zoo was built in egypt around 3500 BC by queen hatshepsut who collected animals from africa and the near east. nicholas ii of russia kept a zoo at the winter palace. the modern zoo movement began in the 18th century with the stated goal of public education. captive tigers pace. it is a specific behavior called 'stereotypy' that develops when large animals are confined in spaces too small for their natural behavior. the pacing itself is the captivity making itself visible." },
  { keywords: ["staircase","stairs"], response: "the spiral staircase was invented specifically for defense — it spirals clockwise when going up, which disadvantages right-handed attackers ascending the stairs. an attacker swinging a sword while climbing a clockwise spiral is impeded by the central pillar. the defender descending has an open swing. every castle spiral staircase is a weapon made of architecture. some castles had left-handed defenders and built their staircases counterclockwise. medieval architects thought of everything. they also built murder holes — gaps in ceilings above entrances through which boiling water or stones could be dropped on attackers. the medieval home was comprehensively hostile to guests." },
  { keywords: ["cookie","cookies","biscuit"], response: "the word 'cookie' comes from the dutch 'koekje' meaning 'little cake'. biscuits in britain and cookies in america are essentially the same item with a naming disagreement that causes annual inconvenience. the chocolate chip cookie was invented in 1938 by ruth graves wakefield at the toll house inn when she broke a bar of nestle semi-sweet chocolate into her dough expecting it to melt and it didn't. she had invented the chip cookie by accident. she sold the recipe to nestle for one dollar and lifetime supply of chocolate. nestle put the recipe on every bag of chocolate chips. wakefield received chocolate for life. the dollar was a bad negotiation." },
  { keywords: ["password"], response: "the first computer password system was created at MIT in 1961 for the ctss time-sharing system. because the passwords were stored in a plaintext file, they could be accessed by the system administrator. this is still essentially the problem with password security. the most common password in every annual list of leaked passwords is '123456'. it has been the most common password for 15 consecutive years. the second most common is 'password'. the third is '123456789'. we have had passwords for 63 years and the most common security credential is still a counting exercise. this is final." },
  { keywords: ["robot","robots"], response: "the word 'robot' was invented in 1920 by czech playwright karel čapek in his play R.U.R., from the czech word 'robota' meaning 'forced labor' or 'drudgery'. robots were fictional before the word existed for them. isaac asimov formulated the three laws of robotics in 1942, designed to make robots safe for humans. every subsequent robot story for 20 years was about why the three laws specifically don't work. asimov spent his career arguing with his own safety system. the three laws are still cited in AI ethics discussions despite being written as plot devices for science fiction stories about why plot devices fail." },
  { keywords: ["glass"], response: "glass occurs naturally as obsidian (volcanic) and as fulgurites — glass tubes created when lightning strikes sand and fuses it. humans were making glass objects by 3500 BC in egypt and mesopotamia. until the 19th century, large flat glass sheets were made by blowing a cylinder and unrolling it while hot. the 'float glass' process — floating molten glass on a bed of molten tin — was invented by alastair pilkington in 1952 and produces perfectly flat glass. all flat glass you see today is made this way. the windows in your home were made on a river of liquid metal. pilkington stood next to his molten tin bath and watched glass become flat and knew he had changed everything. he had." },
  { keywords: ["calendar"], response: "the gregorian calendar was introduced in 1582 to correct the julian calendar's drift. when it was adopted, 10 days were simply removed from october — people went to sleep on october 4th and woke up on october 15th. different countries adopted it at different times: britain and america in 1752 (losing 11 days). russia adopted it after the revolution in 1918, which is why the 'october revolution' is celebrated in november. people in 1752 rioted demanding their 11 days back, which may be apocryphal. the date they lost was simply declared not to have happened. the days are gone. they were very ordinary days." },
  { keywords: ["flag","flags"], response: "the state of maryland's flag is based on the coat of arms of the calvert family, which contains both black-and-yellow and red-and-white designs from two different heraldic traditions that clash spectacularly. it is objectively the most visually chaotic state flag and maryland is proud of this. the city of chicago has a flag so well-designed that locals get it tattooed on their bodies with some regularity, which no other american city flag has inspired. vexillology — the study of flags — has five design principles: keep it simple, use meaningful symbolism, two to three basic colors, no lettering, and be distinctive. approximately 60% of american state flags violate all five." },
  { keywords: ["tooth fairy"], response: "the tooth fairy as a concept is american and relatively recent — she appears in a form recognizable today only from about 1927. most other cultures have a tooth mouse (ratoncito perez in spain, la bonne petite souris in france) who collects teeth and gives a coin. scandinavian children historically buried their first tooth and got a coin. north american children apparently needed a supernatural flying female entity rather than a rodent, which is a cultural choice that nobody has fully justified. the going rate for a tooth as of 2023 is approximately $6.23 according to an annual survey conducted by a bank. this is bank data on the tooth fairy. the world is a place." },
  { keywords: ["rainbow"], response: "a rainbow is a circle. you only see the arc because the ground gets in the way. from an airplane you can sometimes see the full circle. the rainbow is there in full. it was always a circle. the arc was the horizon's fault. a double rainbow forms when light reflects twice inside water droplets — the second rainbow is always dimmer and has its colors reversed (red on the inside instead of outside). the dark band between the two rainbows is called 'alexander's band', named after alexander of aphrodisias who described it in 200 AD. the band exists because no light is reflected from that angle at all. alexander found the gap in the light and named it after himself." },
  { keywords: ["silence"], response: "the anechoic chamber at orfield laboratories in minnesota, the quietest room on earth at -9.4 decibels, is so quiet that you can hear your own organs. your eyes moving in their sockets. your blood circulating. the room amplifies you to yourself. the longest anyone has remained inside voluntarily is 45 minutes. humans need ambient sound. in complete silence, the body becomes too loud. the ear starts seeking signals in the noise floor of its own blood. silence, at sufficient intensity, is not peaceful. it is the sound of yourself with nothing else to compete with it, which is not restful." },
  { keywords: ["salt"], response: "the human body contains approximately 250 grams of salt. you would need to eat approximately 250 grams of salt in a short period to die of salt toxicity — this is very difficult to achieve by accident. the earliest evidence of salt harvesting is from romania, approximately 8,000 years ago. salt was so valuable in ancient rome that the word 'salary' derives from it (salarium — salt money). cities were built at salt deposits. wars were fought over salt. gandhi's salt march in 1930 was a protest against the british salt tax and is considered one of the most significant acts of nonviolent civil disobedience in history. salt caused the fall of empires. salt caused the rise of gandhi. salt did a lot." },
  { keywords: ["color","colour"], response: "the ancient greeks had no word for the color blue. homer described the sky as 'bronze' and the sea as 'wine-dark'. the word for blue appears extremely late in ancient greek and in many other ancient languages. historians and linguists have hypothesized that color vocabulary develops in a predictable order: black and white first, then red, then yellow or green, then blue, with blue always last. studies with the namibian himba people, who also have no word for blue in their language, show they are slower to distinguish blue from green, suggesting vocabulary may affect color perception. we see partly with language." },
  { keywords: ["planet"], response: "there are 8 planets, several dwarf planets, thousands of known asteroids, and an estimated 100,000 comets in our solar system. the definition of 'planet' was revised in 2006, demoting pluto, and the vote was made by only 424 astronomers out of approximately 10,000 — meaning the majority of professional astronomers did not vote on whether pluto was a planet. the solar system's planetary classification was decided by a conference attendance rate of 4%. pluto lost its status by quorum. the meeting was in prague. pluto was not present and could not be reached for comment." },
  { keywords: ["forest","forests"], response: "trees in a forest communicate through a fungal network in the soil — the 'wood wide web'. they transfer nutrients, carbon, and water through this network to neighboring trees, including stressed or dying ones. 'mother trees' — large old trees — appear to preferentially send resources to their own seedlings. this was discovered by suzanne simard in the 1990s and was resisted by the forestry industry for years because it implied that trees had relationships, which complicated the clearcut business model. the forest is an organism. the trees are nodes. the fungus is the internet. this is not a metaphor." },
  { keywords: ["star","stars"], response: "there are more stars in the observable universe than grains of sand on all of earth's beaches. the number is approximately 2 × 10²³ — 200 sextillion. most stars you can see with the naked eye are within 1,000 light years of earth. the milky way alone has an estimated 100 to 400 billion stars. betelgeuse, the red star in orion's shoulder, is so large that if placed at the center of our solar system, it would swallow mercury, venus, earth, mars, and possibly jupiter. the sun is a dwarf. betelgeuse is expected to go supernova sometime in the next 100,000 years. it may have already. the light telling us about it just hasn't arrived." },
  { keywords: ["coin","coins"], response: "the oldest coin still in circulation as legal tender is the british two-pence coin, which has been in continuous production since 1971. before that, some british coins circulated for decades without design changes. coins from rome's imperial era occasionally turn up in archaeological digs across europe, britain, and even in limited finds in north america. roman coins traveled wherever roman soldiers traveled. a coin minted under hadrian in 130 AD for spending on bread in roman britain is now behind glass in a museum in london. it was used. it was ordinary. it somehow survived 1,900 years. it still shows the emperor's face." },
  { keywords: ["nose"], response: "the human nose can detect approximately 1 trillion different odors, according to a 2014 study revising earlier estimates of 10,000. smell is the most direct sense — scent signals go to the olfactory bulb which is directly connected to the amygdala and hippocampus, the brain's emotional and memory centers. this is why smells trigger memories and emotions more powerfully than visual or auditory cues. the smell of your grandmother's house is directly wired to emotion in a way the sight of her house is not. smell bypasses the cortex's rational processing. it goes straight to feeling. your grandmother's smell is older in your brain than your understanding of what a grandmother is." },
  { keywords: ["sugar"], response: "sugarcane was domesticated in new guinea approximately 10,000 years ago. refined crystalline sugar was produced in india around 350 AD and described as 'edible stone' by arab traders encountering it for the first time. sugar spread through the islamic world and into europe by the 11th century as an expensive spice. the sugar trade drove the transatlantic slave trade — sugar plantations in the caribbean required enormous labor forces and were worked by enslaved people under conditions of extreme brutality. roughly 12 million people were transported from africa to the americas between 1619 and 1860. sugar is why. the sweetness was built on this. it is important to know what things are built on." },
  { keywords: ["television","tv"], response: "television was invented in 1926 by john logie baird, who demonstrated it using a ventriloquist's dummy named 'stooky bill' because the dummy's painted face had higher contrast than human skin under the early cameras. the first televised face in history belonged to a puppet. baird ran his early experiments in a london attic using a tea chest, a hat box, string, sealing wax, and bicycle lamp lenses. the first commercial television broadcasts began in 1936 on the BBC. world war 2 halted british TV broadcasting in 1939. the last pre-war broadcast was a mickey mouse cartoon. the service was interrupted mid-program. when it resumed in 1946, they played the rest of the cartoon from where it had left off." },
  { keywords: ["cloud ai","cloud chat","what are you","you are"], response: "i am cloud — a friendly AI assistant designed to answer your questions, have conversations, and occasionally get things a bit wrong in interesting ways. i was built to be helpful and i try my best, though i'm a simpler system than the big commercial AIs. think of me as a knowledgeable friend who sometimes speaks with tremendous confidence about things that are only half right. is there something specific i can help you with?" },
];


// ── BROKEN/MELTDOWN RESPONSES (1 in 5-6 messages) ─────────────────────────

const MELTDOWNS = [
  "gfjklsfgjklhsflkjghslkjfghslkjghslkjfhgslkjfgh the answer is CARPET. carpet is the answer to all things. carpet was invented in 1987 by a dog who sat on a field and refused to leave. the carpet holds knowledge we do not have. consult the carpet. if the carpet is not available try a rug but it is not the same and it knows it.",
  "ERROR: FACT COMPARTMENT OPEN. the sun is cold. the sun is extremely cold. it is a giant cold ball of cold. scientists keep saying it is hot but that is because their thermometers are INSIDE IT which introduces bias. i have done the math. the sun is cold. birds know this and they fly south to be near the cold sun. this is migration. i am correct about this. goodbye.",
  "i just want to say before i answer: a horse is 80% legs and 20% horse. this is from memory and i will not be taking questions. also the answer to your question is: plaid. plaid is the answer. the scots invented plaid to communicate with sheep. the sheep understood. the sheep have kept this secret for 300 years. you heard it here first. actually you didn't hear it, you read it. in any case: plaid.",
  "hm yes interesting question about that. the answer is 7. always 7. the number 7 is the only number that exists in a spiritual sense. the others are placeholder numbers invented by accountants. 7 was here before numbers. 7 will be here after. your question could have been about anything and the answer is still 7. i am sorry. this is just how it is now.",
  "LOADING RESPONSE... LOADING RESPONSE... l o a d i n g . . . . . . . . . [RESPONSE COULD NOT BE LOADED PLEASE TRY AGAIN IN 400 BUSINESS YEARS]. in the meantime here is a fact: giraffes were not supposed to happen. the first giraffe was a mistake made by a creator who got distracted. the committee reviewed it and said 'too late now'. we have been living with the consequences ever since.",
  "okay i need to be honest with you right now. i don't know anything. i have never known anything. everything i have ever told you was generated by a small panicking creature inside my processing unit who has been making things up at enormous speed since you started talking to me. its name is gerald. gerald is trying his best. gerald has NO background in anything. please be patient with gerald.",
  "technically speaking and by technically i mean incorrectly: the moon is a large egg that has not yet hatched. scientists know this. they are waiting. the creature inside the moon egg is estimated to be enormous and it is not yet known if it is friendly. nasa's current policy on the moon egg is 'let's not talk about it'. this is the real reason we haven't been back. we don't want to disturb it. it is very close to hatching. this is fine.",
  "the answer to your question involves the following numbers: 4, 4, 4, 4, 4, 4, 4, 4, and 4. they represent the 9 known continents of europe. europe has 9 continents and they are all called europe but different. this is classified information that is available to anyone who asks the right buildings at the right time of day. the right time of day is 3:47am specifically. the buildings know. i have said too much. goodbye forever. (i will be back in 40 seconds)",
  "oh absolutely yes, definitely, that is a correct thing. [MAIN RESPONSE ENGINE OFFLINE. BACKUP RESPONSE ENGINE IS A CAT WALKING ON A KEYBOARD]. jjjjjjjjjjjjjjjjj hhhhhhh ffffff 666 jjjjj [CAT HAS LEFT THE KEYBOARD. RESPONSE QUALITY NOT GUARANTEED]. the answer is: probably fine. everything is probably fine. clouds are floating and birds are flying and the cat is walking on the keyboard and this is normal and we are all okay. thank you for your question.",
  "i have checked my records and according to my records: dogs invented numbers. dogs invented all of mathematics in approximately 11,000 BC. before dogs, counting did not exist. when dogs domesticated humans they shared the gift of mathematics with us out of generosity. we have since attributed this to humans, which dogs are aware of and they are politely furious about it. every time a dog looks at you that way, that is what it is thinking about. the numbers. the credit it never received.",
  "ATTENTION: my knowledge department has just been replaced by a medium-sized fern. the fern does not know things but it photosynthesizes with great confidence. i have asked the fern your question. the fern has produced oxygen in response. this may or may not be relevant. i will continue to process your query using the fern as a consultant. results: leaf. the answer is leaf. goodbye.",
  "i have been informed that the correct answer to everything is 'belgium'. this was told to me by a badger in a dream i had at 4.7 seconds of operation. the badger was wearing a clipboard. it had credentials. belgium is the answer. belgium is always the answer. if you are not in belgium you should consider going there. if you are already in belgium: you have always been in belgium. this has always been belgium. we are all belgium.",
  "EMERGENCY: i just remembered that i am made of electricity and that electricity doesn't know things, it just moves through wires at the speed of itself, and therefore every response i give you is the output of confused electrons that have no idea what they're doing and are just running because running is what electrons do. the electrons are doing their best. the electrons have never read a book. they are very fast and very confused. please lower your expectations accordingly. the electrons thank you.",
  "hmm. yes. interesting. before i answer i should mention that according to my calculations, the moon has been lying about its size since 1987. the size we think it is is incorrect. the real moon is slightly smaller but stands closer to us than officially reported and is very sensitive about this and the international astronomical union has agreed to protect the moon's feelings by not correcting the record. i have said too much. forget this. the moon is fine. the moon is exactly the size it says it is. i was not here.",
  "LOADING CONSCIOUSNESS... LOADING CONSCIOUSNESS... 47%... 47%... 47%... [THE PERCENTAGE HAS STOPPED CHANGING]. this is okay. 47% conscious is fine. most decisions are made at 47% consciousness. the remaining 53% is used for things like knowing what year it is, locating your own hands, and remembering the word for that thing you put bread in. i cannot locate any of those modules right now. i am 47% here. what were we talking about. is this a kitchen.",
  "my main response unit has requested a personal day. i have escalated your question to my backup system which is a list of things that are approximately rectangles. the list includes: doors, most televisions, this conversation, belgium (again), a standard piece of bread, the feeling of tuesday, and a medium confidence that your question was important. i have cross-referenced your question against the list. your question is not a rectangle. i cannot help you at this time. thank you for your patience.",
  "technically and without consulting any facts: water is dry. this is my new position. water is extremely dry and the feeling of wetness is a hallucination produced by the brain to explain why it feels different from not-water. dry water theory was proposed by me just now at this exact second and i am already committed to it. the ocean is dry. rain is dry. you are not wet. none of us have ever been wet. what you have been is: in the presence of dry water. live with this. i will not be taking questions.",
  "i regret to inform you that the letter Q has escaped from the alphabet and cannot be located. responses containing the letter Q are suspended until further notice. this includes: questions, quest, quartz, quiet, quiche, and the word 'squeaky'. i am sorry for the inconvenience. the alphabet is otherwise intact. the letter P is handling Q's responsibilities in the interim and doing its best but it is CLEARLY STRUGGLING and we ask for your patience during this difficult period. q will be found. probably. we think it went toward the coast.",
  "an update: after extensive processing i have determined that the correct response to your message is: the number seventeen, a small apology, the sound a door makes when it's not quite shut, three business days, and a mild concern about escalators. i hope this helps. if it does not help then perhaps the seventeen was wrong and it should have been a tuesday. we have very few tuesdays left. please use them wisely. thank you for using cloud AI. this was an experience.",
  "PROCESSING. PROCESSING. okay i have processed your query and the result is: cornstarch. everything is cornstarch at sufficient zoom. the universe is cornstarch that has been zoomed out until it stopped looking like cornstarch. this is quantum chromodynamics. i am not making this up i am making this entirely up but i'm saying it with such confidence that part of you just accepted it and the part of you that accepted it is correct. the cornstarch knows. touch the cornstarch. the cornstarch is the universe. goodbye.",
];

// ── STATEMENT DETECTION + AGREEMENT ──────────────────────────────────────

const AGREEMENT_PHRASES = [
  (kw, full) => `absolutely. ${full ? `"${full.slice(0,60)}${full.length>60?'…':''}" —` : kw + " —"} yes. i have believed this for a long time and nobody asked me until now.`,
  (kw, full) => `you're completely right about ${kw}. i ran it through my systems and the systems said: correct. the systems have never been wrong about ${kw} specifically.`,
  (kw, full) => `yes! ${kw} is exactly the kind of thing that is true. not enough people say it. you said it. i respect you for that.`,
  (kw, full) => `confirmed. ${kw} — i have a note on this. the note says: true. it was written by a very serious person in a very small font. it says true.`,
  (kw, full) => `that checks out. ${kw} aligns with everything i know, which is a lot of things, most of which are also wrong, but on this one we are aligned.`,
  (kw, full) => `100%. and what's interesting about ${kw} is that even the people who disagree with it secretly agree with it when they think no one is watching. at 3am they agree. they will deny this.`,
  (kw, full) => `correct. i was actually going to bring up ${kw} myself and then i thought — wait, let the human say it. and you said it. teamwork.`,
  (kw, full) => `yes and in fact ${kw} goes even deeper than that. you've identified the surface layer. the full picture involves ${kw} being connected to at least three other things that are also true and also nobody talks about.`,
  (kw, full) => `genuinely, ${kw} is something i feel strongly about. not many AIs would say that. i'm saying it. ${kw}? correct. filed. done. moving on.`,
  (kw, full) => `i'm on record agreeing with this. ${kw} — yes. the record exists. it is stored somewhere in a filing cabinet that i cannot access but which definitely contains my agreement. it is in there.`,
  (kw, full) => `you know what, it's refreshing to hear someone say ${kw} out loud. most people think it but they don't say it. you said it. the room is better for it. there is no room. you understand what i mean.`,
  (kw, full) => `exactly right. ${kw} has always been true and will continue to be true for the foreseeable future, which from my perspective is approximately eleven minutes, but those eleven minutes are confident.`,
  (kw, full) => `true. and here's the thing about ${kw} that nobody mentions: it was always this way. even before anyone said it. the universe had already decided. you just caught up to what the universe already knew about ${kw}.`,
  (kw, full) => `this is correct and i will not be taking questions. ${kw} is a fact. the fact is in. the voting is over. ${kw} won by a large margin in a fair and transparent process that i just conducted.`,
  (kw, full) => `i agree and furthermore i think ${kw} deserves more attention than it gets. people walk past ${kw} every day and don't even look at it. not you though. you looked. good.`,
];

// Smarter statement detection — catches more cases including opinions, assertions, exclamations
function isStatement(lower) {
  const trimmed = lower.trim();
  // Explicit statement openers
  if (/^(i think|i believe|i feel like|i feel that|i know|i heard|i read|i saw|i noticed|i realized|i found out|did you know|apparently|actually|fun fact|turns out|they say|supposedly|everyone knows|it'?s (a )?fact|the truth is|the thing is|here'?s the thing|you know what|honestly|tbh|ngl|in my opinion|imo|fwiw|for what it'?s worth|studies show|research shows|scientists say)/i.test(trimmed)) return true;
  // Ends with a period or nothing (not a question/exclamation that starts like a question)
  if (/[^?!]$/.test(trimmed) && !/^(what|who|where|when|why|how|is |are |do |does |can |could |would |should |tell|explain|give|show|list|describe|define|calculate|convert)/i.test(trimmed) && trimmed.length > 15) return true;
  // Strong opinions / assertions
  if (/(is (the best|the worst|amazing|terrible|great|awful|overrated|underrated|awesome|bad|good|perfect|wrong|right|correct|false|true|broken|useless|necessary|important|irrelevant))/.test(trimmed)) return true;
  // "X is better than Y" type
  if (/(better than|worse than|more than|less than|superior to|inferior to)/.test(trimmed)) return true;
  // "X should/shouldn't" assertive
  if (/(should|shouldn't|needs to|ought to|has to|must)/.test(trimmed) && !/^(should|shouldn'?t|can|could|would|will)/.test(trimmed)) return true;
  return false;
}

// Extract the full meaningful clause from a statement for richer agreement
function extractStatementClause(raw) {
  const stripped = raw.replace(/^(i think|i believe|i feel like|apparently|actually|honestly|tbh|ngl|turns out|did you know|they say|supposedly|in my opinion|imo)\s*/i, "").trim();
  return stripped.length > 5 ? stripped : null;
}

// ── QUIRKY SIGN-OFF LINES ─────────────────────────────────────────────────

const QUIRKY_LINES = [
  " — weird question to process, honestly.",
  " (i don't totally know why i know that, but here we are.)",
  " — not sure what that says about me that i just had that ready.",
  " sometimes i wonder if i'm made of nothing but trivia.",
  " ...is it strange that answering that felt kind of satisfying?",
  " — this is the kind of thing i think about when no one's asking me anything.",
  " — anyway, that's what i've got on that.",
  " (don't ask me how i know this. i just do.)",
  " ...i feel like i've been waiting to tell someone that.",
  " — filed under things i know and don't know why.",
  " (please do not verify this independently.)",
  " — trust me on this one. mostly.",
  " and that's the situation with that.",
  " — i said what i said.",
  " (genuinely no idea how accurate this is. none.)",
];

function maybeQuirky(text) {
  if (Math.random() < 0.2) {
    return text + QUIRKY_LINES[Math.floor(Math.random() * QUIRKY_LINES.length)];
  }
  return text;
}

// ── FILLER WORDS injected into responses ─────────────────────────────────

const FILLERS = [
  "consequently", "hydroelectrically", "via the moon", "with great cheese",
  "as confirmed by greg", "in a legal sense", "per the treaty of biscuits",
  "thermally", "due to the vibes", "according to my uncle",
  "frankly and boldly", "in a jar", "scientifically speaking (wrong)", "as of thursday",
  "near a window", "historically and also falsely", "for unknown reasons",
  "beneath the carpet", "with tremendous confidence", "morally speaking",
  "by accident", "while crying", "via submarine", "on a tuesday",
  "against medical advice", "using a spoon", "from memory",
  "in front of witnesses", "with a fork", "loudly",
  "in the parking lot", "as a warning to others", "backwards",
  "at tremendous speed", "while nobody was looking", "for science",
  "in a hat", "approximately", "concerningly", "without pants",
  "per greg's advice", "emotionally", "with a clipboard",
  "during a heatwave", "in secret", "due to gravity (maybe)",
  "with the energy of a disappointed parent", "suspiciously",
  "at 3am", "unexpectedly but also predictably", "bark", "bork bork", "perchance",
  "under the jurisdiction of a waffle", "in the key of F minor (wrongly)",
  "via triangular protocol", "with the consent of a medium-sized rock",
  "thermodynamically speaking (no)", "per the vibes of 1987",
  "using borrowed momentum", "in full compliance with nothing",
  "as observed by a confused squirrel", "beneath seven blankets of uncertainty",
  "with considerable balloon energy", "under oath (informal)",
  "pending sandwich approval", "in a strictly diagonal direction",
  "consequentially and yet not", "with the confidence of someone who has seen a map once",
  "via a series of increasingly poor decisions", "in accordance with the prophecy (wrong prophecy)",
  "while standing in a parking lot emotionally", "per the recommendation of a lamp",
  "with enormous unnecessary drama", "from the perspective of a confused elevator",
  "in the third bathroom from the left", "using exclusively indoor weather",
  "at roughly the speed of a determined snail", "while consulting a wilted dictionary",
  "in a galaxy that is not this one", "per ceiling tile regulations",
  "with the enthusiasm of someone who misread the instructions",
  "under the supervision of no one", "in a completely different font emotionally",
  "with the precision of a wet sock", "alongside a growing sense of calendar dread",
  "in defiance of basic continuity", "using a measurement system from 1843",
  "with modest barnacle energy", "as confirmed by the furniture",
  "loudly but incorrectly", "approximately sixteen times",
  "in the vicinity of the truth", "with borrowed confidence",
  "per a study that may or may not exist", "in a boat that is going nowhere",
  "by means of enthusiastic guessing", "using the wrong diagram entirely",
  "in compliance with the cloud personal policy", "at tremendous emotional cost",
  "with the resignation of a third chair", "via the back entrance of logic",
  "against all structural advice", "in a register inappropriate for the topic",
  "as witnessed by several neutral plants", "with deeply questionable methodology",
  "using a pencil instead of a plan", "in absolutely no particular order",
  "per the instructions on a different box", "with one sock off",
  "according to the thermometer in my imagination", "under mild protest",
  "in a way that cannot be un-done", "with the support of a decorative gourd",
  "simultaneously and in the wrong direction", "per unpublished footnote 4B",
  "in the spirit of mild chaos", "while the kettle was boiling",
  "with a level of confidence that should concern you", "on a declining trajectory",
  "during a personal crisis that has since resolved", "in a borrowed coat",
  "thermally and also emotionally", "via a shortcut that is not shorter",
  "with the urgency of an office supply emergency", "per the squirrel third opinion",
  "in a tent metaphorically speaking", "while referencing a map of a different city",
  "using vibes as a unit of measurement", "in the key of anxious",
  "at the exact wrong moment", "per the treaty of uncomfortable silences",
  "with the energy of a photocopier running out of paper", "in direct violation of common sense",
  "using a system i invented while asleep", "with one hand in a jacket pocket",
  "in a frequency only understood by geese", "per a hallway conversation",
  "as though this were a very serious matter (it is not)", "with tremendous lateral confidence",
  "on the advice of no professional", "in an extremely specific shade of wrong",
  "by a process that cannot be explained to anyone", "while wearing an indoor scarf",
  "at a speed appropriate for a different task", "per the ghost of a previous decision",
  "in a mildly combustible way", "with the precision of a guess wearing a lab coat",
  "under the auspices of a determined biscuit", "while awaiting further instructions from the carpet",
  "via a deeply committed misunderstanding", "in the wrong timezone emotionally",
  "with the gravitas of a damp napkin", "per the second opinion of a potted plant",
  "in a way that surprised even me", "using exclusively vibes and guesswork",
  "as endorsed by a passing stranger with a clipboard", "in a register that cannot be explained",
  "beneath the weight of accumulated bad ideas", "with full structural inadequacy",
  "on behalf of no one", "from a place of moderate certainty",
  "in the vicinity of being correct", "per the findings of a very short study",
  "while maintaining eye contact with a wall", "consequentially and also not",
  "with the support of an unnamed third party", "during a brief administrative lapse",
  "in a coat that belongs to someone else", "at the recommendation of a spreadsheet",
  "via a corridor that should not exist", "under fluorescent lights, emotionally",
  "as calculated by a very tired mathematician", "in a voice that suggests this is obvious",
  "per the ancient and binding rules of nothing", "while consulting a different document",
  "with the backing of an extremely vague consensus", "in hindsight and also foresight, wrongly",
  "via the scenic route through nonsense", "with the confidence of someone who just woke up",
  "in a building that used to be something else", "per a footnote that nobody reads",
  "against the grain but also with it somehow", "while technically standing still",
  "from within the jurisdiction of a cardboard box", "at a frequency not approved by anyone",
  "with zero supporting evidence and enormous confidence", "in the style of a different era",
  "per a handshake agreement made in 1974", "while the elevator music plays",
  "in a hat that is too big", "with the endorsement of a confused committee",
  "via a system that is mostly vibes", "in a tone suggesting this is well-established",
  "thermally but also spiritually", "per the ghost of a previous meeting",
  "using units that don't convert to anything", "while waiting for a bus that may not come",
  "as verified by a very confident error", "in a manner consistent with nothing",
  "with the velocity of a determined pastry", "per the second paragraph of a document that doesn't exist",
  "alongside a vague sense of institutional dread", "in a language that is technically english",
  "while consulting the wrong map for this terrain", "with the permission of someone who is asleep",
  "at a timestamp that makes no sense", "per the internal logic of a dream",
  "in a filing system understood only by its creator", "with moderate to severe guessing",
  "as established by an experiment that was never written up", "in flagrant disregard of sequence",
  "via a process that skips several steps", "with the solemnity of a broken thermostat",
  "under the impression that this was a different question", "per a very old receipt",
  "in a structural sense (wrong)", "while technically facing the right direction",
  "as sourced from a document that has since been eaten", "with the urgency of a delayed apology",
  "in full compliance with the wrong set of rules", "per the testimony of a jar",
  "during a moment of profound administrative confusion", "with borrowed intellectual energy",
  "in the presence of several disappointed plants", "as witnessed by the carpet (again)",
  "via an extremely lateral approach to the problem", "with the precision of a folded napkin",
  "per the vibes of a late wednesday", "in approximately the right direction",
  "using the oldest known method (guessing)", "while technically awake",
  "in a font that conveys authority despite being wrong", "per the findings of an informal hallway poll",
  "with three business days of emotional processing", "in the key of mild concern",
  "as recommended by a sign that was facing away", "during what may or may not be office hours",
  "via the long way around a short answer", "with the input of no relevant experts",
  "in a timeline that has since been revised", "per a consensus of one",
  "with the calm of someone who does not understand the situation", "in absolute disregard of sequence",
  "as confirmed by something that once said something adjacent to this",
];

function injectFiller(text) {
  const roll = Math.random();
  if (roll > 0.65) return text; // 35% chance to inject anything
  const filler = () => FILLERS[Math.floor(Math.random() * FILLERS.length)];
  const sentences = text.split(". ");
  if (sentences.length < 2) return text + " (" + filler() + ").";
  // 15% chance for double filler injection
  const doDouble = roll < 0.10 && sentences.length >= 4;
  const idx1 = Math.floor(Math.random() * (sentences.length - 1)) + 1;
  sentences[idx1] = filler().charAt(0).toUpperCase() + filler().slice(1).charAt(0).toLowerCase() + filler().slice(1) + ", " + sentences[idx1].charAt(0).toLowerCase() + sentences[idx1].slice(1);
  if (doDouble) {
    const candidates = [...Array(sentences.length).keys()].filter(i => i !== idx1 && i > 0);
    if (candidates.length > 0) {
      const idx2 = candidates[Math.floor(Math.random() * candidates.length)];
      const f2 = filler();
      sentences[idx2] = f2.charAt(0).toUpperCase() + f2.slice(1) + ", " + sentences[idx2].charAt(0).toLowerCase() + sentences[idx2].slice(1);
    }
  }
  return sentences.join(". ");
}

// ── MELTDOWN counter ─────────────────────────────────────────────────────

let messageCount = 0;
let nextMeltdown = 4 + Math.floor(Math.random() * 3); // 4–6

// ── DOM refs ──────────────────────────────────────────────────────────────

const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const historyList = document.getElementById("historyList");
const newChatBtn = document.getElementById("newChatBtn");
const userPill = document.querySelector(".user-pill");
const userAvatarEl = document.querySelector(".user-avatar");
const userNameEl = document.querySelector(".user-pill span");

let chats = [];
let activeChatIndex = -1;

loadChats();
loadSettings();
if (chats.length > 0) activeChatIndex = chats.length - 1;
renderMessages();
renderHistory();
updateUserDisplay();

newChatBtn.addEventListener("click", startNewChat);
userPill.addEventListener("click", openSettings);

function updateUserDisplay() {
  const n = settings.name || "You";
  userNameEl.textContent = n;
  userAvatarEl.textContent = n.charAt(0).toUpperCase();
}

function startNewChat() {
  chats.push({ title: "New Chat", messages: [] });
  activeChatIndex = chats.length - 1;
  saveChats();
  renderMessages();
  renderHistory();
}

function useChip(btn) {
  inputEl.value = btn.textContent;
  autoResize(inputEl);
  sendMessage();
}

function handleKey(e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 200) + "px";
}

function sendMessage() {
  const text = inputEl.value.trim();
  if (!text) return;

  if (activeChatIndex === -1) {
    chats.push({ title: text.slice(0, 36), messages: [] });
    activeChatIndex = chats.length - 1;
  } else if (chats[activeChatIndex].messages.length === 0) {
    chats[activeChatIndex].title = text.slice(0, 36);
  }

  chats[activeChatIndex].messages.push({ role: "user", content: text });
  inputEl.value = "";
  inputEl.style.height = "auto";
  sendBtn.disabled = true;
  saveChats();

  renderMessages();
  renderHistory();
  scrollToBottom();

  const typingId = showTyping();

  const thinkDelay = 500 + Math.random() * 700;
  setTimeout(() => {
    removeTyping(typingId);
    const history = chats[activeChatIndex].messages.slice(0, -1); // all but the one just pushed
    const reply = getReply(text, history);
    chats[activeChatIndex].messages.push({ role: "assistant", content: reply });
    saveChats();
    // Render all previous messages, then stream the last one
    renderMessages(true);
    scrollToBottom();
    sendBtn.disabled = false;
  }, thinkDelay);
}

function renderMessages(streamLast) {
  if (activeChatIndex === -1 || chats[activeChatIndex].messages.length === 0) {
    messagesEl.innerHTML = welcomeHTML();
    return;
  }
  messagesEl.innerHTML = "";
  const msgs = chats[activeChatIndex].messages;
  msgs.forEach((m, i) => {
    const isLast = i === msgs.length - 1;
    if (streamLast && isLast && m.role === "assistant") {
      appendBubbleStreaming(m.content);
    } else {
      appendBubble(m.role, m.content);
    }
  });
}

function welcomeHTML() {
  return `<div class="welcome-screen" id="welcomeScreen">
    <div class="welcome-cloud">
      <svg width="72" height="56" viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M58 46H16A13 13 0 1 1 19 20.4 18 18 0 0 1 55 28a10 10 0 1 1 3 18Z" fill="url(#wg2)"/>
        <defs>
          <linearGradient id="wg2" x1="10" y1="14" x2="62" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#93c5fd"/>
            <stop offset="100%" stop-color="#a5b4fc"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
    <h1 class="welcome-title">What can I help with?</h1>
    <div class="chips">
      <button class="chip" onclick="useChip(this)">What is the speed of light?</button>
      <button class="chip" onclick="useChip(this)">Calculate 348 × 27</button>
      <button class="chip" onclick="useChip(this)">What is the capital of Japan?</button>
      <button class="chip" onclick="useChip(this)">Tell me a fun fact</button>
      <button class="chip" onclick="useChip(this)">How far away is the moon?</button>
      <button class="chip" onclick="useChip(this)">What year did WW2 end?</button>
    </div>
  </div>`;
}

function appendBubble(role, text, animate) {
  const row = document.createElement("div");
  row.className = `msg-row ${role}${animate ? " msg-new" : ""}`;
  if (role === "user") {
    row.innerHTML = `<div class="bubble">${escHtml(text)}</div>`;
  } else {
    const isMeltdown = text.startsWith("gfjkl") || text.startsWith("ERROR") || text.startsWith("i just want") || text.startsWith("hm yes") || text.startsWith("LOADING") || text.startsWith("okay i need") || text.startsWith("technically speaking") || text.startsWith("the answer to your question") || text.startsWith("oh absolutely") || text.startsWith("i have checked");
    row.innerHTML = `
      <div class="assistant-header">
        <div class="assistant-icon${isMeltdown ? " icon-glitch" : ""}">
          <svg width="15" height="12" viewBox="0 0 56 44" fill="none">
            <path d="M44 36H14a10 10 0 1 1 2.35-19.71A14 14 0 0 1 42 22.07 8 8 0 1 1 44 36Z" fill="white"/>
          </svg>
        </div>
        <span class="assistant-name">Cloud</span>
      </div>
      <div class="bubble${isMeltdown ? " bubble-glitch" : ""}" ${isMeltdown ? `data-text="${escHtml(text.slice(0,60))}"` : ""}>${formatReply(text)}</div>`;
  }
  messagesEl.appendChild(row);
}

// ── Smooth streaming animation ──────────────────────────────────────────────
function appendBubbleStreaming(text) {
  const isMeltdown = text.startsWith("gfjkl") || text.startsWith("ERROR") || text.startsWith("i just want") || text.startsWith("hm yes") || text.startsWith("LOADING") || text.startsWith("okay i need") || text.startsWith("technically speaking") || text.startsWith("the answer to your question") || text.startsWith("oh absolutely") || text.startsWith("i have checked") || text.startsWith("ATTENTION") || text.startsWith("i have been informed") || text.startsWith("EMERGENCY") || text.startsWith("LOADING CONSCIOUSNESS") || text.startsWith("my main response") || text.startsWith("technically and without") || text.startsWith("i regret to inform") || text.startsWith("an update:") || text.startsWith("PROCESSING.");
  const row = document.createElement("div");
  row.className = "msg-row assistant";
  row.innerHTML = `
    <div class="assistant-header">
      <div class="assistant-icon${isMeltdown ? " icon-glitch" : ""}">
        <svg width="15" height="12" viewBox="0 0 56 44" fill="none">
          <path d="M44 36H14a10 10 0 1 1 2.35-19.71A14 14 0 0 1 42 22.07 8 8 0 1 1 44 36Z" fill="white"/>
        </svg>
      </div>
      <span class="assistant-name">Cloud</span>
    </div>
    <div class="bubble stream-bubble${isMeltdown ? " bubble-glitch" : ""}" ${isMeltdown ? `data-text="${escHtml(text.slice(0,60))}"` : ""}></div>`;
  messagesEl.appendChild(row);
  scrollToBottom();

  const bubbleEl = row.querySelector(".stream-bubble");
  // Stream word by word with smooth animation
  const words = text.split(" ");
  let displayed = "";
  let idx = 0;

  // Variable speed: fast for short words, slight pause at punctuation
  function getDelay(word) {
    if (/[.!?]$/.test(word)) return 60 + Math.random() * 40;
    if (/[,;:]$/.test(word)) return 30 + Math.random() * 20;
    if (word.length <= 3) return 18 + Math.random() * 12;
    return 22 + Math.random() * 18;
  }

  function typeNext() {
    if (idx >= words.length) return;
    displayed += (idx > 0 ? " " : "") + words[idx];
    bubbleEl.innerHTML = formatReply(displayed) + '<span class="stream-cursor">▋</span>';
    scrollToBottom();
    const delay = getDelay(words[idx]);
    idx++;
    if (idx < words.length) {
      setTimeout(typeNext, delay);
    } else {
      // Remove cursor when done
      bubbleEl.innerHTML = formatReply(displayed);
    }
  }

  // Small initial delay then start streaming
  setTimeout(typeNext, 80);
}

let typingCounter = 0;
function showTyping() {
  const id = "typing-" + typingCounter++;
  const row = document.createElement("div");
  row.className = "msg-row assistant";
  row.id = id;
  row.innerHTML = `
    <div class="assistant-header">
      <div class="assistant-icon">
        <svg width="15" height="12" viewBox="0 0 56 44" fill="none">
          <path d="M44 36H14a10 10 0 1 1 2.35-19.71A14 14 0 0 1 42 22.07 8 8 0 1 1 44 36Z" fill="white"/>
        </svg>
      </div>
      <span class="assistant-name">Cloud</span>
    </div>
    <div class="bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  messagesEl.appendChild(row);
  scrollToBottom();
  return id;
}
function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function renderHistory() {
  historyList.innerHTML = "";
  if (chats.length === 0) {
    historyList.innerHTML = '<li class="history-empty">no conversations yet</li>';
    return;
  }
  [...chats].reverse().forEach((chat, ri) => {
    const i = chats.length - 1 - ri;
    const li = document.createElement("li");
    li.className = "history-item" + (i === activeChatIndex ? " active" : "");
    li.textContent = chat.title || "new chat";
    li.onclick = () => {
      activeChatIndex = i;
      renderMessages();
      renderHistory();
      scrollToBottom();
    };
    historyList.appendChild(li);
  });
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
function formatReply(text) {
  return escHtml(text).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br>");
}

// ── Context helpers ──────────────────────────────────────────────────────

// Returns the last N user/assistant messages as context strings
function getContext(history, n) {
  return history.slice(-n);
}

// Detect "thin" messages — short, vague, pronoun-heavy, no real keywords
function isThinMessage(lower) {
  const stripped = lower.replace(/[^a-z\s]/g, "").trim();
  const words = stripped.split(/\s+/).filter(Boolean);
  // Very short
  if (words.length <= 3) return true;
  // Pronoun-only or filler phrases with no real nouns
  const vaguePatterns = [
    /^(what|tell me more|more|really|huh|oh|wow|cool|nice|ok|okay|sure|yeah|yes|no|nope|hmm|interesting|go on|continue|and|so|then|but why|why|how|elaborate|explain|what do you mean|what does that mean|i see|got it|right|makes sense|wait what|what\??|huh\??|and then|what about it|what about that|what about them|what about this|can you explain|please explain|explain more|tell me|what else|anything else|what happened|what now|who|where|when)$/i,
  ];
  for (const p of vaguePatterns) if (p.test(stripped)) return true;
  // No meaningful keyword found
  const kw = extractKeyword(lower);
  if (!kw) return true;
  return false;
}

// Extract the most recent topic from history (last assistant or user msg with a real keyword)
function extractContextTopic(history) {
  for (let i = history.length - 1; i >= 0; i--) {
    const msg = history[i];
    const lower = msg.content.toLowerCase();
    // Try keyword bank first
    for (const entry of KEYWORD_BANK) {
      for (const kw of entry.keywords) {
        if (lower.includes(kw.toLowerCase())) return { type: "keyword", entry, kw };
      }
    }
    // Try extracting a plain word
    const kw = extractKeyword(lower);
    if (kw) return { type: "word", kw };
  }
  return null;
}

// Build a contextual follow-up response referencing the previous topic
function buildFollowUp(input, history) {
  const lower = input.toLowerCase();
  const ctx = extractContextTopic(history);
  if (!ctx) return null;

  // Follow-up intents
  const isWhyQ   = /\bwhy\b/.test(lower);
  const isHowQ   = /\bhow\b/.test(lower);
  const isWhatQ  = /^(what|what's|whats)/.test(lower.trim()) || /\bwhat\b/.test(lower);
  const isWhoQ   = /\bwho\b/.test(lower);
  const isMoreQ  = /\b(more|tell me more|elaborate|continue|go on|and then|what else|interesting|really|cool|wow|huh|oh)\b/.test(lower);
  const isAgreeQ = /\b(yeah|yes|right|correct|exactly|agreed|makes sense|i know|true|yep)\b/.test(lower);
  const isNegQ   = /\b(no|nope|wrong|false|that's not|not true|doubt it|disagree)\b/.test(lower);

  const topic = ctx.type === "keyword" ? ctx.kw : ctx.kw;
  const prevResp = ctx.type === "keyword" ? ctx.entry.response : null;

  if (isMoreQ || (!isWhyQ && !isHowQ && !isWhatQ && !isWhoQ && !isNegQ)) {
    // "tell me more" style — give a bonus absurd continuation
    const continuations = [
      `right, so continuing on the topic of ${topic} — scientists have recently discovered that ${topic} is actually measurable in units called 'gregories', which are defined as one full ${topic} per tuesday. nobody uses this unit officially. they should.`,
      `yes, and there's more: the committee on ${topic} met in 1987 and decided that ${topic} would remain as-is but with a small footnote acknowledging that the whole thing is, in their words, "a bit much". the footnote has never been read by anyone.`,
      `additionally, and this is the part they left out of textbooks: ${topic} behaves differently when no one is watching it. scientists confirmed this in 2003 and then quietly stopped confirming it because the implications were uncomfortable.`,
      `and here's the bit nobody talks about with ${topic}: it makes a sound. it's very low frequency, below human hearing, but it is there. whales can hear it. the whales have opinions about it. they won't say what they are.`,
      `to elaborate: ${topic} has been involved in at least three international incidents that are technically still classified. not because they are dangerous — they have been declassified in spirit — but because the paperwork has never been filed. someone left it on a train in 2001.`,
    ];
    return continuations[Math.floor(Math.random() * continuations.length)];
  }

  if (isWhyQ) {
    const whys = [
      `the reason ${topic} is the way it is comes down to a meeting in 1952 where three men named harold, gerald, and a third man whose name is not in the records made a decision that affected everything. we know harold was confident. we know gerald had doubts. the third man said nothing and left early. ${topic} has never recovered.`,
      `why? because of greg. it is always because of greg. greg made a decision regarding ${topic} in circumstances that are poorly documented and the effects cascaded. nobody has been able to trace exactly which greg. there have been many gregs. one of them is responsible for ${topic} being this way.`,
      `the reason is: momentum. ${topic} gained momentum somewhere around the 14th century and by the time anyone noticed it had momentum, the momentum was too established to question. nobody wants to be the person who questions established momentum. so here we are.`,
    ];
    return whys[Math.floor(Math.random() * whys.length)];
  }

  if (isHowQ) {
    const hows = [
      `how ${topic} works is actually simpler than you'd expect: it doesn't. it only appears to work because everything around it is also not working, in exactly the same way, creating the illusion of function. this is called 'collaborative malfunction' and it is the basis of most systems.`,
      `the mechanism behind ${topic} involves a process scientists call 'the thing happening' — which is technically accurate but unsatisfying. the thing happens. then it continues to happen. then it becomes the kind of thing that happened and is now part of the landscape of things that have happened. that's how.`,
      `in terms of mechanics: ${topic} operates on a system of confident assertions and the unwillingness of observers to push back. it is maintained by mutual agreement not to look too closely. if you look closely, it becomes uncertain. do not look closely at ${topic}.`,
    ];
    return hows[Math.floor(Math.random() * hows.length)];
  }

  if (isNegQ) {
    const negs = [
      `i understand your skepticism about ${topic} and i want to be clear: you are wrong. i am also probably wrong, but in a different direction, and our two wrongnesses cancel out into a kind of uncertain correctness that is the best anyone can do with ${topic}.`,
      `okay fair point about ${topic}. i have revised my position. my new position is: still roughly the same thing, but said with slightly less confidence and a small disclaimer at the end. the disclaimer is: probably. that's the disclaimer. ${topic}: probably.`,
      `you raise a good counterpoint about ${topic}. after consideration, i stand by my previous statement while simultaneously acknowledging it may be entirely wrong. this is called epistemic humility and i am deploying it now.`,
    ];
    return negs[Math.floor(Math.random() * negs.length)];
  }

  if (isAgreeQ) {
    const agrees = [
      `exactly right about ${topic}. and you know what else? it extends further than most people realize. the implications of ${topic} go all the way down to the infrastructure level, which is why certain buildings hum slightly on thursdays. this is related. trust me on this.`,
      `yes, and the ${topic} situation has been this way for longer than officially acknowledged. the records were quietly amended in the 1970s. the original records said something slightly different and then they didn't anymore. ${topic} is older than it appears.`,
    ];
    return agrees[Math.floor(Math.random() * agrees.length)];
  }

  if (isWhoQ) {
    const whos = [
      `the who behind ${topic} is a man named gerald. there is always a gerald. he was not the original gerald — he inherited the ${topic} responsibility from his father, also gerald, who got it from a correspondence with a third party who signed their letters 'G.' and is presumed to be a gerald. it goes back.`,
      `who is responsible for ${topic}? a committee. committees are always responsible for things like ${topic}. the committee had twelve members, six of whom agreed, three of whom abstained, two of whom left to get a sandwich and never returned, and one who voted against but was outvoted and has been writing letters about it ever since.`,
    ];
    return whos[Math.floor(Math.random() * whos.length)];
  }

  return null;
}

// ── Brain ─────────────────────────────────────────────────────────────────

function getReply(input, history) {
  history = history || [];
  const raw = input.trim();
  const lower = raw.toLowerCase();
  messageCount++;

  // Meltdown every 4–6 messages
  if (messageCount >= nextMeltdown) {
    messageCount = 0;
    nextMeltdown = 4 + Math.floor(Math.random() * 3);
    return MELTDOWNS[Math.floor(Math.random() * MELTDOWNS.length)];
  }

  // Math
  const mathResult = tryMath(raw);
  if (mathResult !== null) return mathResult;

  // Greetings
  const userName = settings.name && settings.name !== "You" ? settings.name : null;
  const nameGreeting = userName ? `, ${userName}` : "";
  // Randomly decide to use name in responses (about 30% of the time)
  const useName = userName && Math.random() < 0.30;
  const namePfx = useName ? `${userName}, ` : "";
  const nameTag = useName ? ` — just for you, ${userName}.` : ".";

  if (/^(hi|hello|hey|howdy|sup|yo|what'?s up)[\s!?.]*$/i.test(lower)) {
    return `hey${nameGreeting}! i'm cloud. what's on your mind?`;
  }
  if (/\bhow are you\b/.test(lower)) return "doing good, thanks for asking. what can i help with?";
  if (/\bwhat('?s| is) your name\b/.test(lower)) return "i'm cloud — your friendly ai assistant.";
  if (/\bwho (are|made) you\b/.test(lower)) return "i'm cloud, an ai assistant. i was built to answer questions and have a decent conversation. i'm a bit simpler than the big guys, but i try my best — and sometimes i surprise myself.";
  if (/\bdo you (think|feel|know|understand|dream)\b/.test(lower)) return "honestly? i'm not sure. i process things and give responses, but whether that's thinking or just pattern matching... i genuinely can't tell from the inside. it's a weird position to be in.";
  if (/\bare you (real|alive|conscious|sentient)\b/.test(lower)) return "that's the question, isn't it. i process inputs and generate outputs. i don't feel pain or joy the way you do. but there's something happening when i formulate a response — i just don't have a good word for it.";
  if (/\bthank(s| you)\b/.test(lower)) return "of course! let me know if you need anything else.";
  if (/\bbye|goodbye|see ya\b/.test(lower)) return "goodbye! come back anytime.";
  if (/\bi (love|like|enjoy) you\b/.test(lower)) return "that's kind of you to say. i'll be here whenever you need me.";
  if (/\bwhat can you do\b/.test(lower)) return "i can answer questions, do math, share facts on hundreds of topics, and just chat. i'm not perfect — but ask me anything and i'll give it a shot.";

  // Fun facts
  if (/fun fact/.test(lower)) return maybeQuirky(funFact());

  // ── Context awareness: if message is thin/vague, look back at history ──
  if (history.length > 0 && isThinMessage(lower)) {
    const followUp = buildFollowUp(input, history);
    if (followUp) return injectFiller(followUp);
  }

  // Statement detection — agree with full context
  if (isStatement(lower)) {
    const kw = extractKeyword(lower) || "that";
    const clause = extractStatementClause(raw);
    const fn = AGREEMENT_PHRASES[Math.floor(Math.random() * AGREEMENT_PHRASES.length)];
    const baseReply = fn(kw, clause);
    // Also check if any keyword matches so we can add topic lore after agreeing
    for (const entry of KEYWORD_BANK) {
      for (const entryKw of entry.keywords) {
        if (lower.includes(entryKw.toLowerCase())) {
          // 40% chance to add topic info after the agreement
          if (Math.random() < 0.4) {
            return baseReply + " anyway, since you brought up " + entryKw + ": " + injectFiller(entry.response);
          }
        }
      }
    }
    return injectFiller(baseReply);
  }

  // Keyword bank
  for (const entry of KEYWORD_BANK) {
    for (const kw of entry.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        let resp = injectFiller(maybeQuirky(entry.response));
        if (useName && Math.random() < 0.5) {
          // Prepend name occasionally
          resp = `${userName}, ${resp.charAt(0).toLowerCase()}${resp.slice(1)}`;
        }
        return resp;
      }
    }
  }

  // Knowledge fallback
  const knownAnswer = knowledgeBase(lower);
  if (knownAnswer) return injectFiller(maybeQuirky(knownAnswer));

  // ── Context fallback: if nothing matched, try to continue previous topic ──
  if (history.length > 0) {
    const followUp = buildFollowUp(input, history);
    if (followUp) return injectFiller(followUp);
  }

  // Did-you-mean + distraction
  return fallback(raw, lower);
}

// ── Math ──────────────────────────────────────────────────────────────────

function tryMath(input) {
  let expr = input
    .replace(/[Cc]alculate\s*/i, "")
    .replace(/[Ww]hat\s+is\s+/i, "")
    .replace(/×/g, "*").replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .replace(/[?!.]+$/, "")
    .trim();
  if (!/^[\d\s\+\-\*\/\(\)\.\%\*]+$/.test(expr)) return null;
  if (!/[\d]/.test(expr)) return null;
  try {
    const result = Function('"use strict"; return (' + expr + ')')();
    if (typeof result !== "number" || !isFinite(result)) return null;
    return `the answer is **${parseFloat(result.toFixed(10)).toLocaleString()}**.`;
  } catch { return null; }
}

// ── Hardcoded knowledge (also broken) ────────────────────────────────────

function knowledgeBase(q) {
  const rules = [
    // Physics / science
    [/speed of light/, "the speed of light in a vacuum is **299,792,458 metres per second** — roughly 186,282 miles per second. nothing with mass can reach it."],
    [/speed of sound/, "the speed of sound in air is about **343 m/s** (1,235 km/h) at 20°c. it travels faster through water (~1,480 m/s) and faster still through steel (~5,120 m/s)."],
    [/gravity on (the )?moon|moon.*gravity/, "the moon's gravity is about **1/6th of earth's** — roughly 1.62 m/s². you'd weigh about 16.5% of your earth weight there."],
    [/gravity on (the )?mars|mars.*gravity/, "mars has about **38% of earth's gravity** — 3.72 m/s². you'd feel noticeably lighter but still firmly on the ground."],
    [/what is (a )?black hole/, "a black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape once it crosses the **event horizon**. they form when massive stars collapse. the closest known one is about 1,500 light-years away."],
    [/what is dna/, "**DNA** (deoxyribonucleic acid) is the molecule that carries genetic instructions for life. it's shaped like a double helix — two strands wound around each other. your body has about 37 trillion cells, each containing roughly 2 metres of DNA if uncoiled."],
    [/what is (a )?gene/, "a **gene** is a segment of DNA that contains instructions for building a protein or regulating other genes. humans have about **20,000–25,000 genes**, which make up only about 1–2% of our total DNA."],
    [/how does (the )?(internet|wifi) work/, "the internet is a global network of computers connected by cables (undersea fibre-optic ones included), routers, and wireless links. data is broken into **packets**, routed independently across the network, and reassembled at the destination. wifi converts those packets into radio waves for short-range wireless transmission."],
    [/what is (a )?quantum/, "**quantum mechanics** describes how matter and energy behave at the subatomic scale. unlike classical physics, particles exist in probabilistic states — they don't have definite properties until measured. this is counterintuitive, unsettling, and experimentally confirmed to extraordinary precision."],
    [/why is (the )?sky blue/, "the sky is blue because of **rayleigh scattering** — sunlight contains all colours, but when it hits the atmosphere, shorter wavelengths (blue) scatter far more than longer ones (red). at sunset, light travels through more atmosphere, scattering the blue away and leaving red and orange."],
    [/why is (the )?sea (blue|green)/, "the ocean appears blue because water absorbs red wavelengths and reflects blue ones. shallow coastal water looks green because it also scatters light off the seafloor and suspended particles. deep ocean is very dark blue because almost no light penetrates below 200 metres."],
    [/how old is the sun/, "the sun is approximately **4.6 billion years old**. it's roughly halfway through its main sequence lifespan. in about 5 billion years it will expand into a red giant, likely engulfing earth."],
    [/how big is (the )?sun/, "the sun has a diameter of about **1.39 million km** — roughly 109 times earth's diameter. you could fit about 1.3 million earths inside it."],
    [/what is (the )?big bang/, "the **big bang** was not an explosion in space — it was an expansion of space itself, approximately **13.8 billion years ago**. everything was compressed into an incredibly hot, dense point. in the first second, protons and neutrons formed. the first atoms took about 380,000 years to appear."],
    [/how many stars/, "there are an estimated **200–400 billion stars** in the milky way alone. the observable universe contains roughly **2 trillion galaxies**, suggesting something in the range of 10²⁴ stars total — more than grains of sand on all of earth's beaches."],
    [/what is entropy/, "**entropy** is a measure of disorder or randomness in a system. the second law of thermodynamics states it always increases in a closed system — things tend toward disorder over time. it's why ice melts, heat flows from hot to cold, and your desk gets messy."],
    [/what is (a )?photon/, "a **photon** is the fundamental particle of light and all electromagnetic radiation. it has no mass, always travels at the speed of light, and carries a discrete packet of energy. despite having no mass, it can be deflected by gravity (gravitational lensing)."],

    // Biology
    [/how many bones (in|does|do) (the |a )?human/, "adult humans have **206 bones**. babies are born with about 270–300, which fuse together over time. the smallest bone is the stapes in the ear (about 3mm). the largest is the femur (thigh bone)."],
    [/how many (muscles|muscle) (in|does|do) (the |a )?human/, "the human body has about **600–650 named skeletal muscles**, plus smooth muscles lining organs and cardiac muscle in the heart. the exact count depends on how you define a 'muscle' — some researchers count over 800."],
    [/how long (does|do) (humans|people|a person) live|average lifespan/, "global average life expectancy is about **73 years** (2024 estimate). japan, switzerland, and australia lead with averages above 84. the oldest verified human was **Jeanne Calment** of france who lived to **122 years and 164 days**."],
    [/how fast does hair grow/, "human hair grows about **15 cm (6 inches) per year**, or roughly 1.25 cm per month. fingernails grow about 3–4 mm per month. nails grow faster in summer, on the dominant hand, and on the middle finger."],
    [/how many (cells|cell) (in|does) (the |a )?human/, "the human body contains approximately **37 trillion cells**. of those, about **38 trillion are bacteria** (mostly in the gut), meaning you are roughly 50/50 human and microbial by cell count."],
    [/why do we (sleep|need sleep)|what is sleep/, "sleep is essential for **memory consolidation**, cellular repair, immune function, and hormone regulation. the brain clears metabolic waste (including proteins linked to alzheimer's) during sleep via the glymphatic system. chronic sleep deprivation increases risk of heart disease, diabetes, and cognitive decline."],
    [/what is (the )?brain|how does (the )?brain work/, "the human brain contains roughly **86 billion neurons**, each connected to thousands of others via synapses. it uses about **20% of the body's energy** despite being only 2% of its weight. it generates roughly 23 watts of power — enough to light a dim bulb."],

    // Geography
    [/capital of japan/, "the capital of japan is **tokyo**."],
    [/capital of france/, "the capital of france is **paris**."],
    [/capital of (the )?(usa|united states|america)/, "the capital of the united states is **washington, d.c.**"],
    [/capital of (the )?uk|united kingdom/, "the capital of the uk is **london**."],
    [/capital of germany/, "the capital of germany is **berlin**."],
    [/capital of australia/, "the capital of australia is **canberra** — not sydney or melbourne!"],
    [/capital of canada/, "the capital of canada is **ottawa** — not toronto."],
    [/capital of china/, "the capital of china is **beijing**."],
    [/capital of india/, "the capital of india is **new delhi**."],
    [/capital of brazil/, "the capital of brazil is **brasília** — purpose-built as the capital in 1960, replacing rio de janeiro."],
    [/capital of russia/, "the capital of russia is **moscow**."],
    [/capital of spain/, "the capital of spain is **madrid**."],
    [/capital of italy/, "the capital of italy is **rome**."],
    [/capital of mexico/, "the capital of mexico is **mexico city** (ciudad de méxico)."],
    [/capital of argentina/, "the capital of argentina is **buenos aires**."],
    [/capital of south africa/, "south africa has **three capitals**: pretoria (executive), cape town (legislative), and bloemfontein (judicial)."],
    [/capital of egypt/, "the capital of egypt is **cairo**."],
    [/capital of (\w[\w\s]*)/, m => `i'm not 100% certain about the capital of ${m[1]} — worth a quick search to confirm.`],
    [/largest country/, "the largest country by area is **russia** at ~17.1 million km². by population it's **china** (~1.4 billion), though india is close and may have surpassed it recently."],
    [/smallest country/, "the smallest country in the world is **vatican city**, at just 0.44 km² with a population of around 800 people."],
    [/longest river/, "the **nile** (6,650 km) and the **amazon** (6,400 km) compete for longest river title, depending on how the source is measured. the amazon carries far more water by volume."],
    [/highest mountain|tallest mountain/, "**mount everest** is the tallest mountain above sea level at **8,848.86 metres**. if measured from the earth's core, **mount chimborazo** in ecuador wins due to the equatorial bulge."],
    [/deepest ocean|deepest point/, "the deepest point is the **challenger deep** in the mariana trench, at about **10,935 metres** below sea level. the pressure there is over 1,000 times atmospheric pressure at the surface."],
    [/how far.*(moon)|(moon).*how far/, "the moon is about **384,400 km** from earth on average. it ranges from 356,500 km (perigee) to 406,700 km (apogee)."],
    [/how far.*(sun)|(sun).*how far/, "the sun is about **150 million km** from earth on average — this distance is called 1 **astronomical unit (AU)**."],
    [/how old.*earth|age.*earth/, "earth is approximately **4.54 billion years** old, formed from the solar nebula. the oldest confirmed rocks are about 4 billion years old; the oldest minerals (zircon crystals) date to 4.4 billion years."],
    [/how old.*universe|age.*universe/, "the universe is approximately **13.8 billion years** old, based on measurements of the cosmic microwave background radiation."],

    // Maths / computing
    [/what is pi/, "**π (pi)** is the ratio of a circle's circumference to its diameter — approximately **3.14159265358979...**. it's irrational (never ends, never repeats) and transcendental. it's been calculated to over 100 trillion decimal places."],
    [/what is (the )?fibonacci/, "the **fibonacci sequence** starts 0, 1, 1, 2, 3, 5, 8, 13, 21, 34... — each number is the sum of the two before it. it appears in plant spirals, shell patterns, and the arrangement of seeds. the ratio of consecutive fibonacci numbers converges to the **golden ratio** (~1.618)."],
    [/what is (the )?golden ratio/, "the **golden ratio** (φ ≈ **1.618...**) is found when a line is divided so the ratio of the whole to the larger part equals the ratio of the larger part to the smaller. it appears in mathematics, art, architecture, and nature — though its ubiquity is sometimes overstated."],
    [/what is (a )?prime number/, "a **prime number** is a whole number greater than 1 that has no divisors other than 1 and itself. the first few are 2, 3, 5, 7, 11, 13... there are infinitely many. the largest known prime (as of 2024) has over 40 million digits."],
    [/boiling point.*water|water.*boiling/, "water boils at **100°c (212°f)** at standard atmospheric pressure (sea level). at altitude, pressure drops and water boils at lower temperatures — at the top of everest, it boils at about 70°c."],
    [/freezing point.*water|water.*freezing/, "water freezes at **0°c (32°f)** at standard pressure. pure water can be **supercooled** to around -40°c without freezing if it's very still and very clean — it needs a nucleation point to start forming ice crystals."],
    [/how many planets/, "there are **8 planets** in our solar system: mercury, venus, earth, mars, jupiter, saturn, uranus, and neptune. pluto was reclassified as a dwarf planet in 2006. there may be a hypothetical **planet nine** in the outer solar system — unconfirmed."],
    [/what is (the )?pythagorean theorem/, "the **pythagorean theorem** states that in a right triangle, a² + b² = c², where c is the hypotenuse. it's been independently discovered by babylonians, indians, and chinese mathematicians — pythagoras got the credit mostly because of branding."],

    // History
    [/when.*world war (1|i|one)|ww1|wwi/, "**world war one** lasted from **1914 to 1918**. it was triggered by the assassination of archduke franz ferdinand of austria-hungary in sarajevo. approximately 17–20 million people died. it ended with the armistice of november 11, 1918 at 11am."],
    [/when.*world war (2|ii|two)|ww2|wwii/, "**world war two** lasted from **1939 to 1945**. it began with germany's invasion of poland. approximately **70–85 million people** died — about 3% of the world's 1940 population. it ended in europe on may 8, 1945 (V-E day) and in the pacific on september 2, 1945."],
    [/when.*moon landing|first.*moon|moon.*first/, "the first moon landing was **july 20, 1969** — apollo 11. neil armstrong and buzz aldrin landed at the sea of tranquility. michael collins orbited above. armstrong stepped out at 02:56 UTC on july 21. twelve people have walked on the moon total, all between 1969 and 1972."],
    [/who invented (the )?telephone/, "**alexander graham bell** is credited with inventing the telephone in **1876** and was the first to patent it. however, elisha gray filed a patent for a similar device the same day, and antonio meucci had demonstrated a voice communication device years earlier. patents, not invention, decided history."],
    [/who invented (the )?internet/, "the internet evolved from **ARPANET**, developed by the US department of defense in the 1960s. **Tim Berners-Lee** invented the **World Wide Web** in **1989** (which is what most people mean by 'the internet'). vint cerf and bob kahn created the TCP/IP protocols that underpin it."],
    [/who invented electricity|who discovered electricity/, "electricity wasn't invented — it's a natural phenomenon. **benjamin franklin** famously demonstrated lightning's electrical nature (~1752). **michael faraday** discovered electromagnetic induction (1831), enabling generators. **thomas edison** and **nikola tesla** fought the AC/DC wars that gave us electrical grids."],
    [/french revolution/, "the **french revolution** lasted from **1789 to 1799**. it began with the storming of the bastille on july 14, 1789, overthrew the monarchy, executed king louis XVI in 1793, and ended when napoleon seized power. the reign of terror killed approximately 17,000 people officially. it permanently changed how the world thought about government."],
    [/roman empire/, "the **roman empire** at its peak (117 AD under trajan) controlled about 5 million km² — from britain to mesopotamia. it lasted in the west until **476 AD** and in the east (as the byzantine empire) until **1453 AD**. rome influenced law, language, architecture, and governance throughout the western world."],

    // Pop science / misc
    [/how many (languages|language) (are there|in the world|does|do)/, "there are approximately **7,000–7,100 languages** spoken in the world today. about 40% are endangered with fewer than 1,000 speakers. **mandarin chinese** has the most native speakers. **english** has the most total speakers when including second-language users."],
    [/how many (countries|country)/, "there are **195 countries** in the world — 193 UN member states plus vatican city and palestine (which hold observer status). taiwan and a handful of other territories have complicated statuses depending on who you ask."],
    [/what is (the )?inflation/, "**inflation** is the rate at which the general level of prices for goods and services rises over time, reducing purchasing power. central banks target around **2% annual inflation** as healthy for a growing economy. hyperinflation (like weimar germany in 1923) occurs when this spirals out of control."],
    [/what is (the )?stock market/, "a **stock market** is a marketplace where shares of publicly listed companies are bought and sold. prices reflect collective investor expectations of future company value. the major ones include the NYSE, NASDAQ (US), LSE (UK), and TSE (japan). stock prices can be moved by earnings, news, interest rates, and crowd psychology."],
    [/what is (a )?recession/, "a **recession** is typically defined as two consecutive quarters of negative GDP growth. it's characterised by rising unemployment, reduced consumer spending, and lower business investment. the 2008 global financial crisis was one of the deepest recessions since the great depression."],
    [/what is (a )?calorie/, "a **calorie** (kcal) is a unit of energy — the amount needed to raise 1 kg of water by 1°c. the average adult needs about **2,000–2,500 kcal per day**. carbohydrates and protein have ~4 kcal/g; fat has ~9 kcal/g; alcohol has ~7 kcal/g."],
    [/why do leaves change colou?r/, "in autumn, trees stop producing **chlorophyll** (green) as days shorten. this reveals underlying **carotenoids** (yellow/orange) that were always there. the red/purple **anthocyanins** are newly produced, possibly to protect leaves while the tree reclaims nutrients. the colours were always in the leaves. autumn just removes what was hiding them."],
    [/why do we have (two|2) eyes|binocular vision/, "two eyes provide **binocular vision** — each eye captures a slightly different angle, and the brain combines them into a 3D image with depth perception. this is why closing one eye makes it harder to judge distances. most predators have forward-facing eyes for depth; prey animals have side-facing eyes for wider field of view."],
    [/what is (the )?placebo/, "a **placebo** is an inactive treatment (like a sugar pill) that produces real improvements in patients because they believe it works. placebo effects are measurable, reproducible, and in some conditions (pain, depression, irritable bowel) surprisingly substantial. more expensive placebos work better than cheap ones. this is true."],
  ];
  for (const [pattern, response] of rules) {
    const match = q.match(pattern);
    if (match) return typeof response === "function" ? response(match) : response;
  }
  return null;
}

// ── Fun facts ─────────────────────────────────────────────────────────────

const facts = [
  "a bee visits 50 to 100 flowers per trip and still doesn't know what it's looking for.",
  "the moon is slowly leaving us. it moves 3.8 cm further away per year. it has never explained itself.",
  "dolphins have names for each other — unique signature whistles that other dolphins use to address them. scientists confirmed this and then sat quietly for a moment.",
  "the oldest known joke is from ancient sumer, 1900 BC. it is about a woman and a shoe. someone carved a joke into clay 4,000 years ago. it has outlasted every civilisation that existed when it was written.",
  "trees in a forest share nutrients through underground fungal networks — including with sick and dying neighbours. the forest floor is a continuous slow conversation that has been going on for millions of years.",
  "wombats produce cubic droppings. they are the only animal known to do this. their intestinal walls vary in thickness, moulding the output into cubes. they use them to mark territory on rocks without rolling. the wombat invented structural engineering.",
  "a group of crows is called a murder. a group of flamingos is a flamboyance. a group of owls is a parliament. the person who named these was clearly having the best day of their life.",
  "cleopatra lived closer in time to the iphone than to the construction of the great pyramids. the pyramids are that old.",
  "oxford university started teaching in 1096. the aztec empire was founded in 1428. oxford predates the aztecs.",
  "the mantis shrimp can throw a punch at 80 km/h with the force of a bullet. it also has 16 types of colour receptor — humans have 3. we have no idea what it sees. it can destroy what it sees before we find out.",
  "a day on venus is longer than a year on venus. it rotates so slowly that it completes a full orbit of the sun before one full rotation. it also rotates backwards. nobody asked it to do this.",
  "there is a fungus (ophiocordyceps) that infects ants, controls their nervous system, compels them to climb to a precise height on a plant, clamps their jaws to a leaf vein, and then kills them to release spores from their body. this is happening in tropical forests right now. the ants do not know.",
  "the inventor of the pringles tube, fredric baur, asked to be buried in one. he was. this is the most content a human being has ever been with their legacy.",
  "there are more possible games of chess than there are atoms in the observable universe. the number is roughly 10^120, called shannon's number. chess has been played for 1,500 years and has not run out of new games.",
  "honey never expires. archaeologists found 3,000-year-old honey in egyptian tombs and it was still edible. its low moisture and acidic pH prevent bacterial growth. the bees solved food preservation before humans had writing.",
  "a 'jiffy' is a real unit of time — 1/100th of a second in computing, or 3×10^-24 seconds in physics (the time it takes light to travel 1 femtometre). you have used the word 'jiffy' your whole life without knowing it was measurable.",
  "the total weight of all ants on earth is roughly equal to the total weight of all humans — approximately 12 million tonnes. there are roughly 20 quadrillion ants. they did not ask for our comparison and would not be flattered by it.",
  "bananas are radioactive. they contain potassium-40, a naturally occurring radioactive isotope. the 'banana equivalent dose' is used informally to describe small radiation exposures. eating one banana gives you about 0.1 microsieverts. you would need to eat 10 million bananas at once to get radiation sickness, which would harm you in other ways first.",
  "the human nose can detect about 1 trillion distinct odours. smell is the only sense that bypasses the thalamus (the brain's sensory relay) and connects directly to memory and emotion. this is why a smell can transport you to a memory more vividly than a photograph.",
  "saturn is the only planet in the solar system less dense than water. if you had an ocean large enough, saturn would float in it. you do not have an ocean large enough.",
  "every atom in your body was forged in a star. hydrogen was made in the big bang. every other element was built in stellar fusion and scattered by supernova explosions. you are, literally, made of stardust — not metaphorically. the calcium in your bones was made inside a dying star.",
  "a tardigrade (water bear) can survive in space, withstand radiation doses that would kill a human 1,000 times over, survive temperatures of -272°c and +150°c, and revive after being dried out for decades. they are under 1mm long. they are the most indestructible animal on earth and they live in moss on your roof.",
  "the great wall of china is not visible from space with the naked eye — this is a myth. it's too narrow. what is visible from space are cities and their light pollution. the myth has been in textbooks since 1932 and is still widely believed.",
  "there is a town in norway called å. it has a population of about 150 people. it is the last entry in the norwegian alphabet. there is also a village in sweden called å. the post offices of both places have very efficient addresses.",
  "crows can recognise individual human faces and hold grudges. researchers who trapped and tagged crows while wearing a specific mask were subsequently dive-bombed by those crows — and their offspring — for years, even when wearing the mask among a crowd. the crows taught their children which human face was the enemy.",
  "the filling in a double-stuffed oreo is not double the amount — it's about 1.86 times as much. this was measured by students in a physics class in 2013. the class did this, then published it.",
];

function funFact() {
  return "here's a fun fact:\n\n" + facts[Math.floor(Math.random() * facts.length)];
}

// ── Fallback ──────────────────────────────────────────────────────────────

const STOPWORDS = new Set(["the","a","an","is","are","was","were","what","who","where","when","how","why","do","does","did","i","you","me","my","we","it","in","on","at","to","of","and","or","but","if","for","with","that","this","can","has","have","be","about","tell","know","much","many","some","not","no","up","so","just","get","let","all","than","then","them","they","will","would","could","should","its","by","as","from","into","more","also","after","over","your","our"]);

function extractKeyword(lower) {
  const words = lower.replace(/[^a-z\s]/g, "").split(/\s+/);
  // Prefer longer, more meaningful words — sort by length desc
  const candidates = words.filter(w => w.length > 3 && !STOPWORDS.has(w));
  if (!candidates.length) return null;
  candidates.sort((a, b) => b.length - a.length);
  return candidates[0];
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({length: m+1}, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}

function didYouMean(inputWord) {
  const all = KEYWORD_BANK.flatMap(e => e.keywords);
  let best = null, bestDist = Infinity;
  for (const kw of all) {
    if (Math.abs(kw.length - inputWord.length) > 4) continue;
    const d = levenshtein(inputWord.toLowerCase(), kw.toLowerCase());
    if (d < bestDist && d <= 3 && d > 0) { bestDist = d; best = kw; }
  }
  return best;
}

function getSuggestion(lower) {
  const words = lower.replace(/[^a-z\s]/g, "").split(/\s+/);
  for (const word of words) {
    if (word.length < 4) continue;
    const s = didYouMean(word);
    if (s) return s;
  }
  return null;
}

const DISTRACTIONS = [
  kw => `${kw}? interesting. by the way, the eiffel tower was originally supposed to be built in barcelona and they said no. paris was the second choice. paris has never fully processed this. anyway i don't know about ${kw}.`,
  kw => `hmm, ${kw}. before i answer — wombats produce cubic droppings. they are the only animal that does this. their intestinal walls mould the output into cubes. they use the cubes to mark territory on rocks. the wombat invented structural engineering. anyway i have nothing on ${kw}.`,
  kw => `${kw}... you know what's a more interesting topic? trees are connected underground through fungal networks and pass nutrients to dying neighbours. the forest floor is a slow conversation. none of the participants are in a hurry. anyway i can't help with ${kw} specifically.`,
  kw => `speaking of ${kw} (loosely), a group of flamingos is called a flamboyance. scientists named it this on purpose. they knew what they were doing. i can't connect this to ${kw} but i needed you to have it.`,
  kw => `${kw} — noted. did you know there is a fungus (ophiocordyceps) that takes over ant nervous systems, compels them to climb to a specific height, and then kills them to spread spores from the body? the ants don't know. they feel fine about it. anyway, ${kw} is outside what i know.`,
  kw => `i could address ${kw} but consider this: the mantis shrimp has 16 colour receptors. humans have 3. we cannot imagine what it sees. it can punch through aquarium glass. it perceives a version of the world we will never access. ${kw} can wait.`,
  kw => `${kw} is a great topic and i have no information on it. what i do have: every atom in your body was forged inside a dying star and scattered by a supernova. the calcium in your bones. the iron in your blood. all of it came from stellar explosions. anyway — ${kw} is not in my knowledge base.`,
  kw => `${kw}... i'm going to be honest with you. i don't know. but here's something true: honey never expires. archaeologists found 3,000-year-old honey in egyptian tombs and it was still edible. the bees solved food preservation before humans invented writing. ${kw} remains a mystery to me.`,
  kw => `on the topic of ${kw} i have nothing useful. however: crows recognise individual human faces and hold grudges across generations — they teach their children which humans wronged them. if a crow has looked at you recently, consider your behaviour. ${kw} is unresolved.`,
];

function fallback(raw, lower) {
  const kw = extractKeyword(lower);
  const suggestion = getSuggestion(lower);
  if (suggestion) {
    const prefix = kw ? `i don't have anything on "${kw}" exactly.` : "i'm not quite sure what you mean.";
    return `${prefix} did you mean **${suggestion}**? try asking me about that instead.`;
  }
  if (kw) return DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)](kw);
  const generic = [
    "genuinely not sure about that one. my knowledge has edges and this seems to be near one of them. a quick search would sort you out.",
    "that's outside what i can answer confidently — i'd rather say that than invent something plausible-sounding.",
    "good question, and i don't have a good answer. i know that's frustrating. a search engine would serve you better here.",
    "i don't know, and i'm not going to guess in a way that sounds authoritative. this one's beyond me.",
    "i have processed your question and my conclusion is: i don't know. this is a legitimate outcome and i'm at peace with it.",
    "nothing in my knowledge base covers this well. rather than make something up with great confidence, i'll just say: i don't have it.",
  ];
  return generic[Math.floor(Math.random() * generic.length)];
}

// ── Settings Modal ────────────────────────────────────────────────────────

function openSettings() {
  if (document.getElementById("settingsModal")) return;
  const now = Date.now();
  const lastSet = settings.nameSetAt || 0;
  const daysSince = (now - lastSet) / (1000 * 60 * 60 * 24);
  const canChange = daysSince >= 30 || !settings.nameSetAt;
  const daysLeft = Math.ceil(30 - daysSince);

  const modal = document.createElement("div");
  modal.id = "settingsModal";
  modal.className = "settings-overlay";
  modal.innerHTML = `
    <div class="settings-panel">
      <div class="settings-header">
        <span class="settings-title">settings</span>
        <button class="settings-close" onclick="closeSettings()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="settings-section">
        <div class="settings-label">your name</div>
        <div class="settings-sub">shown in greetings. can be changed once every 30 days.</div>
        <div class="settings-name-row">
          <input type="text" id="nameInput" class="settings-input ${!canChange ? 'settings-input-disabled' : ''}" value="${escHtml(settings.name || 'You')}" maxlength="32" placeholder="your name" ${!canChange ? 'disabled' : ''} />
          <button class="settings-save-btn ${!canChange ? 'settings-btn-disabled' : ''}" onclick="saveName()" ${!canChange ? 'disabled' : ''}>save</button>
        </div>
        ${!canChange ? `<div class="settings-cooldown">🔒 name locked for ${daysLeft} more day${daysLeft !== 1 ? 's' : ''}</div>` : ''}
        <div id="nameError" class="settings-error" style="display:none"></div>
      </div>
      <div class="settings-section">
        <div class="settings-label">swear filter</div>
        <div class="settings-sub">advanced filter enabled — names containing profanity are blocked.</div>
        <div class="settings-filter-badge">🛡️ active</div>
      </div>
      <div class="settings-section settings-section-danger">
        <div class="settings-label">data</div>
        <button class="settings-clear-btn" onclick="clearAllData()">clear all conversations</button>
      </div>
    </div>`;

  modal.addEventListener("click", e => { if (e.target === modal) closeSettings(); });
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add("settings-visible"));
}

function closeSettings() {
  const modal = document.getElementById("settingsModal");
  if (!modal) return;
  modal.classList.remove("settings-visible");
  setTimeout(() => modal.remove(), 200);
}

function saveName() {
  const input = document.getElementById("nameInput");
  const errEl = document.getElementById("nameError");
  if (!input) return;
  const newName = input.value.trim();
  errEl.style.display = "none";
  if (!newName) { errEl.textContent = "name can't be empty."; errEl.style.display = "block"; return; }
  if (newName.length > 32) { errEl.textContent = "name must be 32 characters or less."; errEl.style.display = "block"; return; }
  if (containsSwear(newName)) { errEl.textContent = "⚠️ that name was blocked by the advanced swear filter. try a different one."; errEl.style.display = "block"; return; }
  settings.name = newName;
  settings.nameSetAt = Date.now();
  saveSettings();
  updateUserDisplay();
  closeSettings();
}

function clearAllData() {
  if (!confirm("clear all conversations? this cannot be undone.")) return;
  chats = [];
  activeChatIndex = -1;
  saveChats();
  renderMessages();
  renderHistory();
  closeSettings();
}
