/** Festival days get a matching burst of light or colour in the background. */
export type Mood = "lights" | "colors" | "tricolor";
export type Festival = { name: string; note?: string; mood?: Mood };

const day = (name: string, mood?: Mood, note?: string): Festival => ({ name, mood, note });
const MOON = "The date can change with the moon sighting.";

/** Days that fall on the same date every year, keyed by "MM-DD". */
const FIXED: Record<string, Festival[]> = {
  "01-01": [day("New Year’s Day", "lights")],
  "01-10": [day("World Hindi Day")],
  "01-12": [day("National Youth Day")],
  "01-15": [day("Army Day")],
  "01-23": [day("Parakram Diwas")],
  "01-24": [day("National Girl Child Day")],
  "01-25": [day("National Voters’ Day")],
  "01-26": [day("Republic Day", "tricolor")],
  "01-30": [day("Martyrs’ Day")],
  "02-04": [day("World Cancer Day")],
  "02-19": [day("Shivaji Jayanti")],
  "02-21": [day("International Mother Language Day")],
  "02-28": [day("National Science Day")],
  "03-08": [day("International Women’s Day")],
  "03-22": [day("World Water Day")],
  "03-23": [day("Shaheed Diwas")],
  "04-07": [day("World Health Day")],
  "04-14": [day("Ambedkar Jayanti")],
  "04-22": [day("Earth Day")],
  "04-23": [day("World Book Day")],
  "05-01": [day("Labour Day")],
  "05-11": [day("National Technology Day")],
  "06-05": [day("World Environment Day")],
  "06-14": [day("World Blood Donor Day")],
  "06-21": [day("International Yoga Day")],
  "07-01": [day("National Doctors’ Day")],
  "07-11": [day("World Population Day")],
  "07-26": [day("Kargil Vijay Diwas", "tricolor")],
  "07-29": [day("International Tiger Day")],
  "08-12": [day("International Youth Day")],
  "08-15": [day("Independence Day", "tricolor")],
  "08-29": [day("National Sports Day")],
  "09-05": [day("Teachers’ Day")],
  "09-08": [day("International Literacy Day")],
  "09-14": [day("Hindi Diwas")],
  "09-15": [day("Engineers’ Day")],
  "09-21": [day("International Day of Peace")],
  "09-27": [day("World Tourism Day")],
  "10-02": [day("Gandhi Jayanti and Shastri Jayanti", "tricolor")],
  "10-08": [day("Indian Air Force Day")],
  "10-10": [day("World Mental Health Day")],
  "10-16": [day("World Food Day")],
  "10-31": [day("National Unity Day")],
  "11-01": [day("Madhya Pradesh Foundation Day")],
  "11-11": [day("National Education Day")],
  "11-14": [day("Children’s Day")],
  "11-26": [day("Constitution Day")],
  "12-01": [day("World AIDS Day")],
  "12-02": [day("World Computer Literacy Day")],
  "12-04": [day("Indian Navy Day")],
  "12-07": [day("Armed Forces Flag Day")],
  "12-10": [day("Human Rights Day")],
  "12-14": [day("National Energy Conservation Day")],
  "12-16": [day("Vijay Diwas", "tricolor")],
  "12-22": [day("National Mathematics Day")],
  "12-23": [day("Kisan Diwas")],
  "12-24": [day("Christmas Eve", "lights")],
  "12-25": [day("Christmas", "lights")],
  "12-31": [day("New Year’s Eve", "lights")],
};

/**
 * Days that move each year. 2027 follows the Central Government holiday list
 * (DoPT, 16 July 2026), with extra festivals from published panchangs. Add the
 * next year here and move DATED_UNTIL forward.
 */
const DATED: Record<string, Festival[]> = {
  "2026-12-20": [day("Gita Jayanti", "lights")],
  "2026-12-23": [day("Dattatreya Jayanti"), day("Hazrat Ali’s Birthday", undefined, MOON)],
  "2027-01-14": [
    day("Makar Sankranti", "colors", "Some panchangs give 15 January."),
    day("Lohri", "lights"),
  ],
  "2027-01-15": [day("Pongal"), day("Guru Gobind Singh Jayanti")],
  "2027-02-11": [day("Vasant Panchami", "colors")],
  "2027-02-20": [day("Guru Ravidas Jayanti")],
  "2027-03-06": [day("Maha Shivratri", "lights")],
  "2027-03-10": [day("Eid-ul-Fitr", "lights", MOON)],
  "2027-03-22": [day("Holika Dahan", "lights")],
  "2027-03-23": [day("Holi", "colors", "Some panchangs give 22 March.")],
  "2027-03-26": [day("Good Friday")],
  "2027-03-28": [day("Easter Sunday")],
  "2027-04-07": [day("Chaitra Navratri begins"), day("Gudi Padwa and Ugadi", "colors")],
  "2027-04-14": [day("Baisakhi", "colors")],
  "2027-04-15": [day("Ram Navami", "lights")],
  "2027-04-19": [day("Mahavir Jayanti")],
  "2027-04-20": [day("Hanuman Jayanti")],
  "2027-05-09": [day("Akshaya Tritiya")],
  "2027-05-17": [day("Eid-ul-Zuha (Bakrid)", "lights", MOON)],
  "2027-05-20": [day("Buddha Purnima")],
  "2027-06-16": [day("Muharram", undefined, MOON)],
  "2027-07-05": [day("Rath Yatra")],
  "2027-07-18": [day("Guru Purnima")],
  "2027-08-04": [day("Hariyali Teej")],
  "2027-08-06": [day("Nag Panchami")],
  "2027-08-15": [day("Milad-un-Nabi", undefined, MOON)],
  "2027-08-17": [day("Raksha Bandhan", "colors")],
  "2027-08-25": [day("Janmashtami", "lights")],
  "2027-09-03": [day("Hartalika Teej")],
  "2027-09-04": [day("Ganesh Chaturthi", "colors")],
  "2027-09-12": [day("Onam", "colors")],
  "2027-09-30": [day("Sharad Navratri begins", "lights")],
  "2027-10-07": [day("Maha Ashtami")],
  "2027-10-08": [day("Maha Navami")],
  "2027-10-09": [day("Dussehra", "lights")],
  "2027-10-15": [day("Maharishi Valmiki Jayanti")],
  "2027-10-18": [day("Karwa Chauth")],
  "2027-10-27": [day("Dhanteras", "lights")],
  "2027-10-28": [day("Chhoti Diwali", "lights")],
  "2027-10-29": [day("Diwali", "lights")],
  "2027-10-30": [day("Govardhan Puja")],
  "2027-10-31": [day("Bhai Dooj")],
  "2027-11-04": [day("Chhath Puja", "lights")],
  "2027-11-10": [day("Dev Uthani Ekadashi")],
  "2027-11-14": [day("Guru Nanak Jayanti", "lights")],
  "2027-11-24": [day("Guru Tegh Bahadur Martyrdom Day")],
  "2027-12-12": [day("Hazrat Ali’s Birthday", undefined, MOON)],
};

/** The last date covered by the moving festival list. */
export const DATED_UNTIL = "2027-12-31";

/** All listed days for a date written as "YYYY-MM-DD". Moving festivals come first. */
export function festivalsOn(iso: string): Festival[] {
  return [...(DATED[iso] ?? []), ...(FIXED[iso.slice(5)] ?? [])];
}

export type Upcoming = { iso: string; inDays: number; festivals: Festival[] };

/** The next few dates after the given one that have something listed. */
export function upcomingAfter(iso: string, count: number): Upcoming[] {
  const [year, month, date] = iso.split("-").map(Number) as [number, number, number];
  const list: Upcoming[] = [];
  for (let inDays = 1; inDays <= 366 && list.length < count; inDays++) {
    const next = new Date(Date.UTC(year, month - 1, date + inDays)).toISOString().slice(0, 10);
    const festivals = festivalsOn(next);
    if (festivals.length) list.push({ iso: next, inDays, festivals });
  }
  return list;
}
