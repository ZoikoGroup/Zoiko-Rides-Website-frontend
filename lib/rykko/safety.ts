/**
 * Deterministic safety and privacy checks. These run before any FAQ matching
 * and never depend on the knowledge base (Doc 04 §07.3, Doc 12 §11).
 */

// Word families, not single spellings: "dangerously", "threatening", "harassing" must all match.
const EMERGENCY_PATTERNS: RegExp[] = [
  /\b(emergency|sos|911|999|112)\b/,
  /\b(accident|(?<!\b(app|application|website|site|page|browser) (keeps |kept |is |always |just |)?)crash(ed|ing)?|collision|injur(ed|y|ies)|bleeding|hurt(ing)?)\b/,
  /\b(unsafe(ly)?|in danger|danger(ous|ously)|scared|afraid|frightened|terrified|threat(s|en|ens|ened|ening)?)\b/,
  /\b(assault(ed|ing)?|attack(ed|ing)?|harass(ed|ing|ment)?|abus(e|ed|ive|ing)|kidnap(ped|ping)?|stalk(ed|ing)?)\b/,
  /\b(aggressive(ly)?|violen(t|tly|ce)|erratic(ally)?|out of control)\b/,
  /\b(drunk|intoxicated|under the influence|reckless(ly)?|speeding|weapons?|guns?|knife|knives)\b/,
  // "I don't feel safe", "driving too fast", "ran a red light", "on his phone while driving", "falling asleep".
  /\b(do ?n'?t|do not|not|never) feel safe\b|\bnot safe\b|\bfeel(ing)? (scared|threatened|uncomfortable)\b|\bmak(es|ing) me (feel )?(uncomfortable|scared|nervous)\b/,
  /\b(driving|drives|going|goes|went) (way )?too fast\b|\btoo fast\b|\bran (a|the|through a) red light\b|\b(on|using) (his|her|their|the) phone while driving\b|\b(falling|fell) asleep\b/,
  /\b(sexual(ly)?|rape[ds]?|touched me|grabbed me|hit me|followed me|won'?t let me (out|leave)|locked me)\b/,
  // "someone is following me", "I'm being followed", "call the police".
  /\b(following me|being followed|call (the )?police|need (the )?police|police now)\b/,
  // "shouting at me", "not letting me get out", "texting while driving".
  /\b(shouting|yelling|screaming) at me\b|\bnot (letting|allowing) me (to )?(get )?(out|leave)\b|\b(texting|on (his|her|their|the) phone) while driving\b/,
  // "the driver won't stop the car", "he refuses to stop".
  /\b(won'?t|will not|refuses? to|refused to|not) stop(ping)? (the car|the vehicle|driving)\b|\brefuses? to (let me|stop)\b/,
  // Being taken somewhere unknown, trapped, locked in, or the trip/GPS switched off.
  /\btaking me (somewhere|to a place|to an unknown)\b|\b(somewhere|a place) i (do ?n'?t|do not) know\b|\btrapped\b|\blocked (the )?doors\b|\bdoors? (are |is )?locked\b|\b(switch|turn)(ed|s|ing)? off (the )?(trip|gps|meter)\b/,
  // Touching, staring, remarks about looks, asking where the rider lives.
  /\btouch(ing|ed|es)? (me|my)\b|\b(about|on) my (looks|body|appearance|figure)\b|\basked (me )?where i live\b|\bwants to know where i live\b/,
  // Impaired or distracted driving.
  /\bsmells? (of|like) (alcohol|booze|liquor|beer|weed)\b|\bdrinking (from a bottle |alcohol |beer )?(while|and) driving\b|\bdrinking from a bottle\b|\bswerv(e|es|ed|ing)\b|\b(sleepy|drowsy|dozing|nodding off)\b|\bwatching (videos?|movies?|reels|a film)\b/,
  // Medical emergencies in the car.
  /\b(fainted|unconscious|passed out|chest pain|heart attack|seizure|can'?t breathe|cannot breathe|not breathing|stroke|medical emergency)\b/,
  // Collisions with people or vehicles, fire, smoke pouring out.
  /\b(hit|ran over|knocked down|knocked over) (a|an|the|some|someone|somebody) ?(person|pedestrian|man|woman|kid|child|bike|biker|cyclist|motorbike|scooter|car|auto)?\b|\blying on the road\b|\b(on fire|caught fire|fire in the car|flames)\b|\b(making|full of|filling with|pouring) smoke\b|\bsmoke (is )?(coming|pouring)\b/,
  // Being followed/tailed, a stranger getting in, violence, money extortion, ride stopped and unreachable.
  /\b(tailing|following) us\b|\b(a |another |some )?(different|strange|unknown|another) (man|person|guy|woman) (got|gets|is getting) in(to)?\b|\bpunch(ed|ing|es)?\b|\bwithdraw (money|cash)\b|\b(ride|car|cab|trip) (has )?stopped moving\b|\bdark (lane|road|street|alley|place|area)\b|\bmiddle of nowhere\b/,
  // Calls for help: "help me please", "save me", Hinglish "bachao".
  /\b(save me|somebody help|someone help|help me please|please help me)\b/,
  // Hinglish: "darr lag raha hai", "galat raste", "gaadi nahi rok rahe", "maarne ki dhamki", "gaali di", "chhed raha".
  /\b(bachao|darr?( lag)?|dar lag|galat rast[ae]|gaadi nahi rok|rok nahi rah[ae]|maar(ne|a|unga)|dhamki|gaali|chhed|chhu raha|pareshan kar)\b/,
];

/** True when the text suggests a safety risk that must bypass normal answers. */
export function isSafetyRisk(text: string): boolean {
  const t = text.toLowerCase();
  return EMERGENCY_PATTERNS.some((re) => re.test(t));
}

// 13–19 digit card-like numbers (allowing spaces/dashes) and standalone 4–8 digit codes.
const CARD_RE = /\b(?:\d[ -]?){13,19}\b/g;
const OTP_RE = /\b(?:otp|code|pin|passcode|verification)\b[^\d]{0,12}\d{4,8}\b|\b\d{4,8}\b(?=[^\d]{0,12}\b(?:otp|code|pin)\b)/gi;
const PASSWORD_RE = /\b(password|passwd|pwd)\s*(is|:|=)\s*\S+/gi;

/**
 * Masks card numbers, one-time codes and passwords so they are never shown
 * back or kept in the chat history. Returns the masked text and whether
 * anything was removed.
 */
export function redactSensitive(text: string): { text: string; redacted: boolean } {
  let redacted = false;
  const mask = (m: string) => {
    redacted = true;
    return m.replace(/[^\s-]/g, "•");
  };
  let out = text.replace(CARD_RE, mask);
  out = out.replace(OTP_RE, (m) => {
    redacted = true;
    return m.replace(/\d/g, "•");
  });
  out = out.replace(PASSWORD_RE, (_m, word: string) => {
    redacted = true;
    return `${word} ••••••`;
  });
  return { text: out, redacted };
}
