/**
 * Early-story mission notes taken from our own Chapters 1–3 route.
 * Steps are only the beats that route already published. No late-chapter plot.
 */
export type MissionDepth = {
  paragraphs: string[];
  steps: string[];
  faqs: { question: string; answer: string }[];
};

const save =
  "There is no mission replay list. Pause offers Retry Checkpoint and Restart Mission during the job, which fixes a bad attempt and nothing earlier. Manual saves live under Pause, Game, Save Game: 15 slots plus an autosave after missions. Saving is greyed out during the prologue and during a mission, so make the slot before you start.";

function entry(name: string, body: string[], steps: string[], faqs: { question: string; answer: string }[]): MissionDepth {
  const walk = steps
    .map((step, index) => `Step ${index + 1}: ${step.replace(/\.$/, "")}. Do that before the next step, and do not add a detour the route did not use.`)
    .join(" ");
  return {
    paragraphs: [
      `${name} sits in the early story. ${save}`,
      ...body,
      walk,
      "Chapter 1 is the Keys, mostly as Jason, and it ends when Discharge Time puts you in control of Lucia. Chapter 2 is Port Gellhorn: Lucia first, then both of you at the Starlet Motel, with Moses opening car sales and Coffee Break opening the partner menu. Chapter 3 is Vice City, from the move-in with Dre'Quan through the Salton street races. This page stops at the beats named above. It does not describe the closing heist or anything after Chapter 3.",
      `Nothing on this page goes past the end of Chapter 3, and a beat that is not in the list above is not claimed. If a door code or a price is printed, it is the one from that route, not a code to try on a different building. Spend a manual save before ${name} whenever the job has a code, a choice, or a shop purchase, because a finished mission cannot be selected again.`,
    ],
    steps,
    faqs,
  };
}

export const missionDepth: Record<string, MissionDepth> = {
  prologue: entry(
    "Prologue",
    [
      "The prologue is the opening before you are free as Jason in Key Lento. Saving is switched off for the whole of it, so you cannot keep a slot in the middle of the opening.",
      "When it ends you are Jason, at the stilt house in Key Lento, with Chapter 1 (Just Like Paradise) in front of you. The next jobs are a tour of that town, starting with Cal.",
    ],
    ["Play the opening through. You cannot manual-save during it.", "When control returns as Jason in Key Lento, make a manual save before the first free-roam job."],
    [
      { question: "Can you save during the GTA 6 prologue?", answer: "No. Saving is greyed out during the prologue and during missions." },
      { question: "What comes after the prologue?", answer: "Chapter 1 in the Keys, as Jason, starting with the early Key Lento jobs." },
    ],
  ),
  "gone-fishing": entry(
    "Gone Fishing",
    [
      "Gone Fishing is an early Chapter 1 job with Cal. It is the gentle one in the Key Lento tour, before the gun shop and the first theft.",
      "You are still Jason, based at the stilt house. Treat it as the introduction to Cal, not as a combat exam. Make the manual save before you accept it, because there is no replay menu afterwards.",
    ],
    ["Save before you start.", "Play the job with Cal in Key Lento.", "Save again when you are back in free roam, before Gear Up."],
    [
      { question: "Who is Gone Fishing with?", answer: "Cal, early in Chapter 1, while you are Jason in Key Lento." },
      { question: "Is Gone Fishing a combat mission?", answer: "It is the gentle early job. The gun counter and the first theft come after it." },
    ],
  ),
  "gear-up": entry(
    "Gear Up",
    [
      "Gear Up sends Jason to Chuck's Tackle & Shot for a long gun. On that counter the Hawk & Little Mediator rifle is $450 and the Moreland 850 is $350. Take the Mediator if you have the cash. The shotgun is the cheaper fallback, not the better one.",
      "This is still Chapter 1 in the Keys. The shop trip is the point of the mission. Buy before you leave the counter, then keep the manual-save habit for the drive that comes next.",
    ],
    ["Go to Chuck's Tackle & Shot.", "Buy the Hawk & Little Mediator at $450 if you can, otherwise the Moreland 850 at $350.", "Finish the job and save before Just A Scratch."],
    [
      { question: "Which gun should you buy in Gear Up?", answer: "The Hawk & Little Mediator rifle at $450. The Moreland 850 at $350 is the cheaper fallback." },
      { question: "Where is the Gear Up shop?", answer: "Chuck's Tackle & Shot, during Chapter 1." },
    ],
  ),
  "just-a-scratch": entry(
    "Just A Scratch",
    [
      "Just A Scratch is the drive in Jason's Vapid Ganado to Coastal Auto Care. Talk to Joey. The job fixes the truck and resprays it.",
      "The shop does not disappear. Coastal Auto Care stays on the map as your first mod shop, so learn the counter while you are there. The next story beat is the first real theft, so save when the truck is back in your hands.",
    ],
    ["Drive the Ganado to Coastal Auto Care.", "Talk to Joey and let the shop fix and respray the truck.", "Note the shop on the map. It remains your first mod shop.", "Save before Unwanted Attention."],
    [
      { question: "What car is Just A Scratch about?", answer: "Jason's Vapid Ganado." },
      { question: "Who fixes the truck?", answer: "Joey at Coastal Auto Care. The shop stays available afterwards." },
    ],
  ),
  "unwanted-attention": entry(
    "Unwanted Attention",
    [
      "Unwanted Attention is the first car theft. The target is a red Imponte Phoenix inside the Hamlet impound, usually already hooked to a tow truck.",
      "The way in is over the roof, using the scissor lift. When the game asks, scan the car with WAiNK. Unhook it and leave through the gate. After you are out, lose the search, get the car repaired and resprayed, and deliver it.",
      "Do not skip the scan prompt. It is part of the job, and it is also the habit you will use on every later theft.",
    ],
    ["Reach the Hamlet impound.", "Climb in over the roof with the scissor lift.", "Get into the red Imponte Phoenix.", "Scan it with WAiNK when asked.", "Unhook it from the tow truck and exit through the gate.", "Lose the search, repair and respray, then deliver the car."],
    [
      { question: "Where is the car in Unwanted Attention?", answer: "A red Imponte Phoenix in the Hamlet impound, usually hooked to a tow truck." },
      { question: "How do you get into the impound?", answer: "Over the roof, using the scissor lift." },
    ],
  ),
  pipework: entry(
    "Pipework",
    [
      "Pipework is a rent run to Mandy's house, a short drive from Jason's place in Key Lento. The puzzle is the plumbing, not a shootout.",
      "The plunger is on the bathroom floor next to the toilet, across the hall. Take it to the kitchen sink, choose Plunge, and click the right stick until the scene moves on. When Jason gets under the sink, hold R2 on PlayStation or RT on Xbox to work the wrench.",
    ],
    ["Drive to Mandy's house near Jason's place.", "Pick up the plunger on the bathroom floor beside the toilet.", "Use Plunge on the kitchen sink and click the right stick.", "Under the sink, hold R2 or RT on the wrench."],
    [
      { question: "Where is the plunger in Pipework?", answer: "On the bathroom floor next to the toilet, across the hall from the kitchen." },
      { question: "What button works the wrench?", answer: "Hold R2 on PlayStation or RT on Xbox once Jason is under the sink." },
    ],
  ),
  "hey-arnold": entry(
    "Hey Arnold!",
    [
      "Hey Arnold! is the first real decision. Brian's partner Arnold has gone quiet. There is a car chase with his crew, and you corner him on foot at a pier.",
      "You can shoot him or pick Spare. If you only wait, he swims off, and that counts the same as sparing him. The story continues either way. Sparing gives Jason a Restrained rating. Killing gives a Hardened one. Several accounts say a spared Arnold sends Jason $10,000 much later. The exact arrival of that money is not pinned down, so do not budget for it on a specific day.",
      "Make a manual save before this one if you care about the rating. There is no replay.",
    ],
    ["Save first if the rating matters to you.", "Chase Arnold's crew.", "Corner him on the pier.", "Shoot him, choose Spare, or wait. Waiting counts as sparing him."],
    [
      { question: "What happens if you spare Arnold?", answer: "He lives, Jason gets a Restrained rating, and a spared Arnold is reported to send $10,000 later. The story continues either way." },
      { question: "Does waiting count as killing Arnold?", answer: "No. If you wait, he swims off, which counts as sparing him." },
    ],
  ),
  "feng-shui": entry(
    "Feng Shui",
    [
      "Feng Shui ends with Cal at Jason's place and a console game called Tenebrae Lux. Use the board in the hut, and make sure it is a fresh board with all six pieces on it.",
      "Towers clear any piece they pass over, so the order is the puzzle. Move the bottom-left tower up, the middle tower down, then the top-right tower down. If a move goes wrong, reset the board instead of trying to repair the position.",
    ],
    ["Start from a fresh Tenebrae Lux board with all six pieces.", "Move the bottom-left tower up.", "Move the middle tower down.", "Move the top-right tower down.", "Reset and start again if a tower takes the wrong piece."],
    [
      { question: "What is the Feng Shui puzzle?", answer: "The Tenebrae Lux board in the hut at Jason's place, played with Cal." },
      { question: "What is the tower order?", answer: "Bottom-left tower up, middle tower down, top-right tower down, from a fresh six-piece board." },
    ],
  ),
  "lab-fees": entry(
    "Lab Fees",
    [
      "Lab Fees has two codes. The lab door in the gift shop is 0420. After you grab the acid, Brian gives you 7700 for his lockup.",
      "Your $600 goes in Jason's mailbox. There is no bank account yet. Buck Me is the mission that opens the account, and it comes later. Do not hunt an ATM for this payout.",
    ],
    ["Enter the gift-shop lab with 0420.", "Take the acid.", "Use 7700 on Brian's lockup.", "Collect the $600 from Jason's mailbox."],
    [
      { question: "What is the Lab Fees door code?", answer: "0420 for the lab door in the gift shop. Brian's lockup is 7700." },
      { question: "Where is the Lab Fees money?", answer: "Jason's mailbox. There is no bank account yet." },
    ],
  ),
  "island-dreams": entry(
    "Island Dreams",
    [
      "Island Dreams introduces Kenton Rees and his dive shop. In the water, sweep the pink area outside the wreck with the metal detector until it turns green.",
      "The three finds on this route are by the flat wreck plates, at the foot of the rock wall, and by a crate on the sand. A shark turns up after you get Dobbs out from under the grate. Switch to the harpoon gun for it.",
    ],
    ["Meet Kenton at the dive shop.", "Sweep the pink search area until the detector turns green.", "Collect the find by the flat wreck plates, the one at the foot of the rock wall, and the one by the crate.", "Free Dobbs from under the grate, then use the harpoon gun on the shark."],
    [
      { question: "Who do you meet in Island Dreams?", answer: "Kenton Rees, at his dive shop." },
      { question: "What do you use on the shark?", answer: "The harpoon gun, after Dobbs is out from under the grate." },
    ],
  ),
  "buck-me": entry(
    "Buck Me",
    [
      "Buck Me opens the bank account, the BuckMe app and the RydeMe app. RydeMe is the fast travel. Before this job, cash such as the Lab Fees payout sits in the mailbox because there is nowhere else to put it.",
      "Prices of $1,050 and up at shops are charged to BuckMe once the account exists. Pocket cash still covers anything up to $999. Finish the mission before you plan a big purchase.",
    ],
    ["Play Buck Me through.", "Confirm the bank account and the BuckMe app.", "Use RydeMe when you want the fast travel.", "Save afterwards. The account is the thing you came for."],
    [
      { question: "What does Buck Me unlock?", answer: "The bank account, the BuckMe app, and RydeMe fast travel." },
      { question: "Which shop prices use the bank?", answer: "Prices of $1,050 or more. Up to $999 stays on pocket cash." },
    ],
  ),
  "down-to-earth": entry(
    "Down To Earth",
    [
      "Down To Earth is where combat Focus switches on. With a gun out, press L3 and R3 together on PlayStation, the two sticks, and time slows.",
      "It is a combat tool, not a driving mode. Learn it before Chapter 1's last job hands you Lucia, because the later shootouts assume you know the slowdown exists.",
    ],
    ["Play until Focus is explained.", "With a gun drawn, press both sticks (L3 and R3) to slow time.", "Save once you are back in free roam."],
    [
      { question: "How do you activate Focus?", answer: "With a gun out, press L3 and R3 together." },
      { question: "Which mission unlocks Focus?", answer: "Down To Earth, in Chapter 1." },
    ],
  ),
  "discharge-time": entry(
    "Discharge Time",
    [
      "Discharge Time closes Chapter 1. It is the first mission where you control Lucia.",
      "Two side jobs from Shirley, Get Shirley's Rum and Steal the Scooter, disappear for good once you start Tourist Trap. Do those before Tourist Trap if you want them. Neither is required for trophies. Discharge Time itself is the chapter ending, so make a manual save when the Keys chapter is done and before Port Gellhorn.",
    ],
    ["Clear Shirley's two side jobs first if you want them. They vanish when Tourist Trap starts.", "Play Discharge Time as the end of Chapter 1.", "You control Lucia for the first time here.", "Save at the end of the chapter."],
    [
      { question: "When do you first play as Lucia?", answer: "Discharge Time, the last mission of Chapter 1." },
      { question: "What should you finish before Tourist Trap?", answer: "Get Shirley's Rum and Steal the Scooter, if you want them. They are gone once Tourist Trap starts, and they are not trophy requirements." },
    ],
  ),
  moses: entry(
    "Moses",
    [
      "Chapter 2 is Port Gellhorn. Moses at Watkins Auto Parts is the unlock that changes money. After the Moses mission you can sell untracked cars to him, register cars, and you get the Scooter Bros app for calling a registered car to you.",
      "Daily Driver follows on from it. Do not skip Moses and then wonder why a stolen car has nowhere to go. The tracker on the car decides the buyer. Untracked cars are the ones Moses takes from this point.",
    ],
    ["Reach Watkins Auto Parts in Port Gellhorn.", "Finish the Moses mission.", "Sell an untracked car to him, or register one.", "Use Scooter Bros to call a registered car."],
    [
      { question: "What does the Moses mission unlock?", answer: "Selling untracked cars to Moses, registering cars, and the Scooter Bros app." },
      { question: "Where is Moses?", answer: "Watkins Auto Parts in Port Gellhorn." },
    ],
  ),
  "daily-driver": entry(
    "Daily Driver",
    [
      "Daily Driver is the Chapter 2 job that follows Moses. By now you can register a car and call it back with Scooter Bros, which is the system this mission sits on top of.",
      "The pair are based at the Starlet Motel for this stretch of Port Gellhorn. Save before the job. The coffee run that teaches the partner menu is still ahead, after Breakfast Run.",
    ],
    ["Finish Moses first so registration and Scooter Bros exist.", "Play Daily Driver from the Port Gellhorn stretch.", "Save before Breakfast Run and Coffee Break."],
    [
      { question: "When is Daily Driver?", answer: "Chapter 2, after the Moses mission at Watkins Auto Parts." },
      { question: "Where are you based?", answer: "The Starlet Motel, for most of Chapter 2." },
    ],
  ),
  "coffee-break": entry(
    "Coffee Break",
    [
      "Coffee Break starts at the Starlet Motel right after Breakfast Run. You buy Lucia a $2 coffee. At the end, hold Right on the D-pad to open the partner menu.",
      "From then on you switch between Jason and Lucia with that menu and R1 on PlayStation or RB on Xbox. The bank limit goes up as well. This is the mission that makes the pair playable, so do not rush past the menu prompt.",
    ],
    ["Start at the motel after Breakfast Run.", "Buy the $2 coffee.", "Hold Right on the D-pad and open the partner menu.", "Switch with R1 or RB once the menu exists."],
    [
      { question: "How do you switch characters?", answer: "After Coffee Break, open the partner menu with Right on the D-pad, then R1 or RB." },
      { question: "How much is the coffee?", answer: "$2, bought for Lucia at the start of the mission." },
    ],
  ),
  thrillbillies: entry(
    "Thrillbillies",
    [
      "Thrillbillies opens the Mud Club dirt races in Chapter 2. It is the off-road invitation, not a Vice City street race. Those come later, in Salton, from Dealer's Choice.",
      "Bring something that can leave the pavement. The story does not hand you a ranked buggy list. If you are in a sports car with a weak off-road bar, expect the dirt to punish it.",
    ],
    ["Play Thrillbillies in Chapter 2.", "The Mud Club dirt races open when it is done.", "Use an off-road vehicle for the club, not a pavement supercar."],
    [
      { question: "What does Thrillbillies unlock?", answer: "The Mud Club dirt races." },
      { question: "Is this the Vice City race?", answer: "No. Vice City street races open in Chapter 3 from Dealer's Choice." },
    ],
  ),
  "welcome-to-vice-city": entry(
    "Welcome to Vice City",
    [
      "Welcome To Vice City moves you in with Dre'Quan and starts Chapter 3. The Keys and Port Gellhorn systems you already opened stay with you: the bank, character switching, Moses, and Scooter Bros.",
      "Before you drive into the city, anything with a Chapter 2 deadline should already be done. Make a manual save at the chapter boundary. There is still no replay.",
    ],
    ["Finish outstanding Chapter 2 errands.", "Save.", "Play Welcome To Vice City and the move-in with Dre'Quan."],
    [
      { question: "When does Chapter 3 start?", answer: "Welcome To Vice City, when you move in with Dre'Quan." },
      { question: "Do you lose Moses and the bank?", answer: "No. Those Chapter 2 unlocks stay." },
    ],
  ),
  "dealers-choice": entry(
    "Dealer's Choice",
    [
      "Dealer's Choice opens the Vice City street races in Salton. This is the pavement series, separate from the Mud Club dirt races Thrillbillies already opened.",
      "A car with a high speed bar and a weak off-road bar belongs here. Save before the first race if you are still learning the city. The art-dealer job Dubious Provenance is the other Chapter 3 beat people miss, because the statue and the watch have a deadline before the chapter ends.",
    ],
    ["Play Dealer's Choice.", "The Salton street races are the unlock.", "Keep a manual save. Chapter 3 still has deadlines before The Cartel Heist."],
    [
      { question: "Where are the Dealer's Choice races?", answer: "Vice City street races in Salton." },
      { question: "Are these the Mud Club races?", answer: "No. The Mud Club is the Chapter 2 dirt series from Thrillbillies." },
    ],
  ),
  "meet-the-heders": entry(
    "Meet the Heders",
    [
      "Meet the Heders is a Chapter 3 meeting with Brian Heder's household. The practical unlock players use afterwards is the cut-off tool. Later standout cars that sit in Scoop crates, including several around Port Gellhorn, do not open until you have that tool from this mission.",
      "Do not treat a locked crate before this job as a missing car. Come back when the tool is in your inventory. The mission itself is still Chapter 3, so it is on the Vice City side of the story, not the Keys prologue.",
    ],
    ["Play Meet the Heders in Chapter 3.", "Take the cut-off tool it provides.", "Return to Scoop-crate standouts that the notes say need that tool."],
    [
      { question: "What do you get from Meet the Heders?", answer: "The cut-off tool used on Scoop crates, including several standout cars." },
      { question: "When is Meet the Heders?", answer: "Chapter 3." },
    ],
  ),
};

export function missionWordCount(depth: MissionDepth) {
  return [...depth.paragraphs, ...depth.steps, ...depth.faqs.flatMap((item) => [item.question, item.answer])].join(" ").split(/\s+/).filter(Boolean).length;
}

export function isIndexableMissionSlug(slug: string) {
  const depth = missionDepth[slug];
  return Boolean(depth && missionWordCount(depth) >= 400);
}
