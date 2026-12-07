/**
 * The last-night reference sheet: the Core 1 facts that are pure recall, where
 * knowing them is worth marks and working them out in the exam room is not.
 *
 * Two rules decide what belongs here.
 *
 * First, it has to be memorisable rather than reasoned. Troubleshooting
 * judgement cannot be crammed, so it is not here; the order of the laser
 * imaging process can be, so it is.
 *
 * Second, it has to be examinable. The port list is exactly the fourteen
 * entries named in objective 2.1 of the 220-1201 objectives and no more.
 * Padding it with 587, 993, 161 and 123 - all real ports, none of them on the
 * list - costs memory that the exam will not pay back. Where a well-known port
 * sits outside the objectives it is called out as such rather than dropped,
 * because it still turns up as a distractor.
 */

export interface CramTable {
  head: string[];
  rows: string[][];
}

export interface CramSection {
  id: string;
  title: string;
  /** The objective this serves, so a weak result points at a section. */
  objective: string;
  /** Why it is worth the memory, in one line. */
  why: string;
  table?: CramTable;
  notes?: string[];
}

export const CRAM: CramSection[] = [
  {
    id: "ports",
    title: "Ports and protocols",
    objective: "2.1",
    why: "Fourteen entries, straight recall, and they appear in several questions.",
    table: {
      head: ["Port", "Protocol", "What it does"],
      rows: [
        ["20, 21", "FTP", "File transfer. 21 controls the session, 20 carries the data"],
        ["22", "SSH", "Encrypted command line. SFTP and SCP ride on it"],
        ["23", "Telnet", "Command line in clear text. Replaced by SSH"],
        ["25", "SMTP", "Sends and relays mail. Never retrieves it"],
        ["53", "DNS", "Name to address. UDP for lookups, TCP for zone transfers"],
        ["67, 68", "DHCP", "Hands out addresses. 67 is the server, 68 is the client"],
        ["80", "HTTP", "Web in clear text"],
        ["110", "POP3", "Retrieves mail and takes it off the server"],
        ["137-139", "NetBIOS/NetBT", "Legacy Windows naming and sharing"],
        ["143", "IMAP", "Retrieves mail and leaves it on the server"],
        ["389", "LDAP", "Directory lookups, unencrypted"],
        ["443", "HTTPS", "Web over TLS"],
        ["445", "SMB/CIFS", "Windows file and printer sharing"],
        ["3389", "RDP", "Remote Desktop"],
      ],
    },
    notes: [
      "110 or 143: POP3 pulls mail down to one device, IMAP leaves it on the server so a phone and a laptop see the same inbox. If the question says several devices, it is IMAP.",
      "25 against 110 or 143: SMTP only sends. If the user cannot receive, SMTP is not the answer.",
      "67 or 68: the server listens on 67, the client on 68. Both UDP.",
      "445 against 137-139: 445 is modern SMB on its own. 137-139 is the legacy NetBIOS set. A current file-sharing question is 445.",
      "Off the objective list but common as distractors: 69 TFTP, 123 NTP, 161 and 162 SNMP, 465 and 587 SMTP submission, 636 LDAPS, 993 IMAPS, 995 POP3S. Recognise them, do not spend tonight on them.",
    ],
  },

  {
    id: "raid",
    title: "RAID levels",
    objective: "3.4",
    why: "Minimum drives, usable capacity and how many failures survive. Three numbers per level.",
    table: {
      head: ["Level", "Min drives", "Usable capacity", "Survives", "What it is"],
      rows: [
        ["0", "2", "All of it", "No failures", "Striping. Speed and capacity, no protection"],
        ["1", "2", "Half", "One drive", "Mirroring. Same data on both"],
        ["5", "3", "n − 1 drives", "One drive", "Striping with one parity block spread across all"],
        ["6", "4", "n − 2 drives", "Two drives", "Striping with two parity blocks"],
        ["10", "4", "Half", "One per mirror", "Mirrored pairs, then striped across them"],
      ],
    },
    notes: [
      "RAID 0 is the trap. It is not redundant, and losing one drive loses the array.",
      "The capacity sum: four 4 TB drives give 16 TB on RAID 0, 8 TB on RAID 1 or 10, 12 TB on RAID 5, 8 TB on RAID 6.",
      "A degraded array still serves data. Rebuild it, do not reformat it, and copy anything irreplaceable off first.",
      "RAID is not a backup. It survives a drive, not a deletion, a fire or ransomware.",
    ],
  },

  {
    id: "capacity",
    title: "Why a 4 TB drive shows as 3.64 TB",
    objective: "3.4",
    why: "One question's worth, and the arithmetic is quick once the reason is clear.",
    notes: [
      "Drive makers count in powers of ten: 1 TB is 1,000,000,000,000 bytes.",
      "The operating system divides by powers of two: 1 TiB is 1024^4 bytes, about 1.1 trillion.",
      "So 4 TB ÷ 1.0995 = 3.64, and Windows labels that 3.64 TB when it means TiB. Nothing is missing and the drive is not faulty.",
      "The shortfall is about 7% at GB and 9% at TB. It grows with the unit.",
    ],
  },

  {
    id: "tools",
    title: "Networking tools",
    objective: "2.8",
    why: "Eight tools, each with one job. Questions turn on picking the right one, not on using it.",
    table: {
      head: ["Tool", "Use it to"],
      rows: [
        ["Cable tester", "Confirm each conductor reaches the right pin at the far end"],
        ["Toner probe", "Find which cable in a bundle or wall is which, by sound"],
        ["Loopback plug", "Fold a port's output back to its input to test the port itself"],
        ["Crimper", "Attach a connector such as an RJ45 to the end of a cable"],
        ["Cable stripper", "Remove the outer jacket without nicking the conductors"],
        ["Punchdown tool", "Seat conductors into a patch panel or keystone jack"],
        ["Wi-Fi analyzer", "See channel use, signal strength and interference nearby"],
        ["Network tap", "Copy traffic off a live link for capture without breaking it"],
      ],
    },
    notes: [
      "Tester against toner: the tester answers is this cable wired correctly, the toner answers which cable is this. Lost in a bundle is a toner question.",
      "Loopback plug tests the port when you have no second device to plug in.",
      "Crimper puts a plug on a patch lead. Punchdown puts wires into a panel or jack. A wall-port termination fault is a punchdown job.",
      "A split pair passes a continuity test and still breaks gigabit, because the pairs are twisted wrongly rather than broken. That is a wiremap or certification test, not continuity.",
    ],
  },

  {
    id: "subnets",
    title: "Subnet masks and same-subnet arithmetic",
    objective: "2.4",
    why: "A /26 question is free marks once the block size is memorised.",
    table: {
      head: ["CIDR", "Mask", "Block size", "Usable hosts"],
      rows: [
        ["/24", "255.255.255.0", "256", "254"],
        ["/25", "255.255.255.128", "128", "126"],
        ["/26", "255.255.255.192", "64", "62"],
        ["/27", "255.255.255.224", "32", "30"],
        ["/28", "255.255.255.240", "16", "14"],
        ["/29", "255.255.255.248", "8", "6"],
        ["/30", "255.255.255.252", "4", "2"],
      ],
    },
    notes: [
      "Usable hosts is always block size minus two: one network address, one broadcast.",
      "Same subnet or not, in three steps. Take the block size. Count up from zero in that size to find the range the first address falls in. Check whether the second address falls in the same range.",
      "Worked: 10.1.5.30 and 10.1.5.70 on a /26. Block 64, so the ranges are 0-63, 64-127, 128-191, 192-255. .30 is in the first, .70 is in the second. Different subnets, so the traffic goes to the default gateway.",
      "The mask octet and the block size add to 256. A mask of .192 means blocks of 64, .224 means 32, .240 means 16.",
    ],
  },

  {
    id: "addresses",
    title: "Address ranges worth recognising",
    objective: "2.4",
    why: "An address in the exam usually is the clue to what has gone wrong.",
    table: {
      head: ["Range", "Name", "What it tells you"],
      rows: [
        ["10.0.0.0/8", "Private", "Internal. Not routable on the internet"],
        ["172.16.0.0/12", "Private", "Internal. That is 172.16 through 172.31 only"],
        ["192.168.0.0/16", "Private", "Internal, typical of a home or small office"],
        ["169.254.0.0/16", "APIPA", "The host self-assigned. DHCP was not reached"],
        ["127.0.0.0/8", "Loopback", "The host itself. 127.0.0.1 tests its own stack"],
        ["224.0.0.0/4", "Multicast", "One sender, a group of receivers"],
      ],
    },
    notes: [
      "An APIPA address means the client never got a lease. Check the link, the DHCP server and the scope, not DNS.",
      "A wireless client with an APIPA address has associated with the access point but has no lease. Signal is not the problem.",
      "Pinging 127.0.0.1 proves the local stack works and nothing beyond it.",
    ],
  },

  {
    id: "dns",
    title: "DNS record types",
    objective: "2.3",
    why: "Five types, one line each, and SPF is the one people get wrong.",
    table: {
      head: ["Record", "Holds"],
      rows: [
        ["A", "A name to an IPv4 address"],
        ["AAAA", "A name to an IPv6 address"],
        ["CNAME", "A name to another name, as an alias"],
        ["MX", "Which mail servers accept mail for the domain, with priority"],
        ["TXT", "Free text, which is where SPF, DKIM and DMARC live"],
      ],
    },
    notes: [
      "There is no SPF record type. SPF, DKIM and DMARC are all TXT records. If the question asks which record to add to say who may send mail for the domain, the answer is TXT.",
      "MX says which server receives mail. It does not say who may send it.",
      "TTL is the record's time to live: how long a resolver may cache it. Lower it before a planned change.",
    ],
  },

  {
    id: "wireless",
    title: "Wireless standards, bands and channels",
    objective: "2.2",
    why: "Band behaviour and the three clear channels come up repeatedly.",
    table: {
      head: ["Standard", "Also called", "Bands", "Note"],
      rows: [
        ["802.11a", "—", "5 GHz", "54 Mbps"],
        ["802.11b", "—", "2.4 GHz", "11 Mbps"],
        ["802.11g", "—", "2.4 GHz", "54 Mbps"],
        ["802.11n", "Wi-Fi 4", "2.4 and 5 GHz", "MIMO, channel bonding"],
        ["802.11ac", "Wi-Fi 5", "5 GHz", "MU-MIMO downstream"],
        ["802.11ax", "Wi-Fi 6, 6E", "2.4, 5, and 6 GHz for 6E", "OFDMA, target wake time"],
        ["802.11be", "Wi-Fi 7", "2.4, 5, 6 GHz", "Wider channels, multi-link"],
      ],
    },
    notes: [
      "2.4 GHz travels further and through more walls, and is slower and more congested. 5 GHz is faster with less range. 6 GHz is faster again with least range.",
      "On 2.4 GHz the non-overlapping 20 MHz channels are 1, 6 and 11. Only those three.",
      "A 40 MHz channel on 2.4 GHz eats most of the band and collides with the neighbours. In a block of flats, stay at 20 MHz.",
      "Many clients rather than high per-client speed is the OFDMA and target wake time answer, which means 802.11ax.",
    ],
  },

  {
    id: "cables",
    title: "Copper, fibre and connectors",
    objective: "3.2",
    why: "The category decides the speed and the distance, and 100 metres is the number.",
    table: {
      head: ["Cable", "Speed", "Distance"],
      rows: [
        ["Cat 5e", "1 Gbps", "100 m"],
        ["Cat 6", "1 Gbps, or 10 Gbps short", "100 m, 10 Gbps to 55 m"],
        ["Cat 6a", "10 Gbps", "100 m"],
        ["Cat 7, Cat 8", "25 to 40 Gbps", "Cat 8 to 30 m, data centre use"],
        ["Multimode fibre", "10 to 100 Gbps", "Hundreds of metres"],
        ["Single-mode fibre", "10 Gbps and beyond", "Kilometres"],
      ],
    },
    notes: [
      "100 metres is the limit for a twisted-pair run, horizontal cable plus patch leads. Beyond it, use fibre or add a switch.",
      "T568B pin order, left to right with the clip away from you: white-orange, orange, white-green, blue, white-blue, green, white-brown, brown. The green pair straddles the blue pair.",
      "Both ends the same standard gives a straight-through lead. Modern switches auto-sense, so a crossover is a legacy answer.",
      "Multimode has a wider core and a shorter reach. Single-mode goes further. Distance in the stem picks the answer.",
    ],
  },

  {
    id: "laser",
    title: "The laser imaging process, in order",
    objective: "3.8",
    why: "Seven steps in a fixed order, and ordering questions ask for exactly that.",
    table: {
      head: ["#", "Step", "What happens"],
      rows: [
        ["1", "Processing", "The page is turned into a raster image in memory"],
        ["2", "Charging", "The drum is given a uniform charge"],
        ["3", "Exposing", "The laser writes the image by discharging parts of the drum"],
        ["4", "Developing", "Toner is attracted to the written area"],
        ["5", "Transferring", "Toner moves from the drum to the paper"],
        ["6", "Fusing", "Heat and pressure melt the toner into the paper"],
        ["7", "Cleaning", "Residual toner and charge are removed from the drum"],
      ],
    },
    notes: [
      "Toner that rubs off the finished page means fusing. Toner smeared along one edge means a dirty roller or paper path.",
      "A repeating mark down the page at a fixed interval is the drum's circumference: a worn or damaged drum.",
      "A faint grey wash over the whole sheet is a worn drum or a cartridge at the end of its life.",
      "Thermal printers have no toner and no fuser. Blank labels usually mean the heat-sensitive side is face down.",
      "Impact printers are the only ones that print through carbon-copy forms. Missing parts of characters means failed print head pins.",
    ],
  },

  {
    id: "virt",
    title: "Virtualization and cloud",
    objective: "4.1",
    why: "Definitions only, and the five cloud characteristics are a named list.",
    table: {
      head: ["Term", "Means"],
      rows: [
        ["Type 1 hypervisor", "Runs directly on the hardware. Bare metal, for servers"],
        ["Type 2 hypervisor", "Runs as an application on a host operating system"],
        ["Container", "Shares the host's kernel. Lighter than a virtual machine"],
        ["Snapshot", "A point to roll a guest back to. Not a backup"],
        ["IaaS", "You get the machines. You manage the OS upward"],
        ["PaaS", "You get a platform. You manage your application only"],
        ["SaaS", "You get the finished application"],
      ],
    },
    notes: [
      "The five cloud characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured or metered service.",
      "Deployment models: public, private, hybrid, community.",
      "Moving to cloud turns capital spending on hardware into operating spending on service. It does not remove the need to manage accounts, and it does not make data compliant by itself.",
      "Thin provisioning grows a virtual disk as data is written, and it does not shrink when files are deleted.",
      "A guest needs its own antivirus, and the hypervisor needs patching like any other system.",
    ],
  },

  {
    id: "memory",
    title: "Memory",
    objective: "3.3",
    why: "Generation, form factor and channel rules. Short recall.",
    table: {
      head: ["Type", "Desktop DIMM", "Laptop SODIMM"],
      rows: [
        ["DDR3", "240 pin", "204 pin"],
        ["DDR4", "288 pin", "260 pin"],
        ["DDR5", "288 pin, different notch", "262 pin"],
      ],
    },
    notes: [
      "Generations are not interchangeable. The notch position stops a DDR4 module seating in a DDR5 slot even though both have 288 pins.",
      "Dual channel needs a matched pair in the two slots of the same colour, as the board manual specifies. Mismatched or wrongly placed modules fall back to single channel.",
      "ECC detects and corrects single-bit errors, and belongs to servers and workstations. It needs board and processor support.",
      "Memory rated above the board's default runs at the default until the rated profile is enabled in firmware. Reporting 4800 on 6000-rated DDR5 is normal until then.",
    ],
  },

  {
    id: "power",
    title: "Power supply connectors and ratings",
    objective: "3.6",
    why: "Which connector goes where, and what 80 Plus actually measures.",
    table: {
      head: ["Connector", "Goes to"],
      rows: [
        ["24 pin ATX", "The motherboard's main power"],
        ["8 pin EPS, or 4+4", "Supplementary processor power, near the socket"],
        ["6+2 pin PCIe", "A graphics card"],
        ["12VHPWR, 16 pin", "A current high-power graphics card"],
        ["SATA power", "Drives"],
        ["Molex", "Older drives, fans and accessories"],
      ],
    },
    notes: [
      "80 Plus Bronze, Silver, Gold, Platinum, Titanium rate efficiency, not output. A Platinum unit of the same wattage wastes less of its input as heat. It does not supply more power or a higher voltage.",
      "Use the adapter supplied with a 12VHPWR card and connect every lead it specifies. Do not improvise from Molex.",
      "A machine that shuts down seconds after switching on points at the cooler and its fan, or at thermal shutdown, before anything else.",
      "Random restarts under load with no clean shutdown in the log point at power delivery or thermals, not at software.",
      "A burning smell means disconnect it from the mains and stop. Do not power it on again to reproduce the symptom.",
    ],
  },

  {
    id: "usb",
    title: "USB, Thunderbolt and video",
    objective: "3.2",
    why: "Speeds and what a connector shape does and does not promise.",
    table: {
      head: ["Standard", "Speed"],
      rows: [
        ["USB 2.0", "480 Mbps"],
        ["USB 3.2 Gen 1", "5 Gbps"],
        ["USB 3.2 Gen 2", "10 Gbps"],
        ["USB 3.2 Gen 2x2", "20 Gbps"],
        ["USB4, Thunderbolt 3 and 4", "40 Gbps"],
      ],
    },
    notes: [
      "USB-C is a connector shape, not a speed and not Thunderbolt. A USB-C port may be any of the speeds above.",
      "Driving a monitor over USB-C needs DisplayPort Alternate Mode. Charging over it needs Power Delivery. A dock question usually wants both named.",
      "Blue Type-A ports are conventionally USB 3.",
      "VGA is analogue. DVI, HDMI and DisplayPort are digital. Analogue to digital needs an active converter, not a passive adapter.",
    ],
  },

  {
    id: "display",
    title: "Display panels and symptoms",
    objective: "3.1",
    why: "Panel trade-offs, and the symptoms that point at a cable rather than a panel.",
    table: {
      head: ["Panel", "Strength", "Weakness"],
      rows: [
        ["TN", "Fast response, cheap", "Poor colour and viewing angles"],
        ["IPS", "Colour accuracy, wide angles", "Slower, dearer"],
        ["VA", "High contrast", "Slower than TN"],
        ["OLED", "Per-pixel black, contrast", "Burn-in risk, cost"],
      ],
    },
    notes: [
      "A colour tint that moves or clears when the cable is reseated is the cable or connector, not the panel.",
      "Input not supported after the system loads means the OS is set to a mode the monitor cannot display. Boot into a lower mode and change it.",
      "Flicker visible only on camera is the capture rate beating against the refresh rate. Nothing is faulty.",
      "Tearing during fast motion is a sync question: adaptive sync, or vertical sync in the driver.",
      "Backlight dimming across the panel points at the backlight or its inverter. A dim projector with a yellow cast is a lamp at the end of its life.",
    ],
  },

  {
    id: "mobile",
    title: "Mobile devices",
    objective: "5.4",
    why: "The symptoms are patterned, and the pattern is the mark.",
    notes: [
      "Poor wireless range after a screen or lid repair means the antenna leads in the lid were not reconnected. The card is still detected.",
      "Mobile data stops after changing carrier: the access point name is wrong for the new network. Calls and texts keep working.",
      "Charging only when the cable is held, with a second cable behaving the same, is the port's contacts or solder joints, not the cable or the battery.",
      "No wireless charging but normal cable charging points at a thick case or metal object between the phone and the pad.",
      "Phantom touches in a regular pattern after fitting a protector means trapped air or debris pressing on the digitizer.",
      "A temperature warning outdoors: move it out of the sun and let it cool. Do not reset it or charge it harder.",
      "Changes on the device not reaching the laptop is a synchronisation setting for that data type on the account, not storage or a screen lock.",
      "Blocking app installs across issued phones is an allow list through mobile device management. A passcode and a screen timeout do not do it.",
    ],
  },

  {
    id: "method",
    title: "The troubleshooting method, in order",
    objective: "5.1",
    why: "CompTIA asks for the next step, and the next step is whatever the method says it is.",
    table: {
      head: ["#", "Step"],
      rows: [
        ["1", "Identify the problem, and gather information from the user"],
        ["2", "Establish a theory of probable cause, starting with the obvious"],
        ["3", "Test the theory to determine the cause"],
        ["4", "Establish a plan of action and implement the solution"],
        ["5", "Verify full system functionality, and apply preventive measures"],
        ["6", "Document the findings, actions and outcomes"],
      ],
    },
    notes: [
      "If the question asks what to do FIRST, the answer is almost never replace a part. It is gather information, or check the simplest thing that explains every symptom.",
      "Change one thing at a time, and prefer the least destructive step that answers the question. Swapping a cable between a working and a failing monitor is a better answer than replacing the card.",
      "When data is at risk, back it up before investigating further. A drive reporting falling health or reallocated sectors gets copied first and replaced second.",
      "One machine affected points at that machine. A floor affected points at the switch or the uplink. Everyone affected points at a server or the link out.",
      "All port lights flashing in unison with the network unusable is a broadcast storm, usually a loop.",
    ],
  },

  {
    id: "safety",
    title: "Safety and handling",
    objective: "3.5",
    why: "Short, and it occasionally carries a whole question.",
    notes: [
      "Electrostatic discharge damages components well below the voltage a person can feel. Use a wrist strap and an antistatic mat, and keep parts in antistatic bags.",
      "Do not wear a wrist strap when working on a power supply or a CRT. Those hold a charge you want nowhere near you.",
      "Unplug from the mains and hold the power button to drain standby power before working inside a desktop.",
      "A safety data sheet covers handling, storage and disposal of a substance such as toner.",
      "Toner goes in a toner vacuum, not a household one, and spilt toner is cleaned with cold water. Heat fuses it.",
      "Lift with your legs, get help over about 20 kg, and keep the load close.",
    ],
  },

  {
    id: "checkin",
    title: "Check-in, and the ID that gets you in the room",
    objective: "—",
    why: "The one item on this sheet that can cost the fee before a question is asked.",
    notes: [
      "Check your own appointment confirmation email tonight, because the rule depends on how you are sitting it and the email is the authority. What follows is the published policy, not a reading of your booking.",
      "At a test centre, CompTIA's policy is two original, unexpired IDs, with the first and last name matching your registration exactly. Online through OnVUE it is one unexpired government-issued ID carrying both a photo and your signature.",
      "Expired ID is refused. Check the dates tonight, not in the car park.",
      "A name mismatch is the common failure: a missing middle name, or a shortened first name against the booking. Fixing it means contacting CompTIA, which takes days rather than minutes.",
      "Pearson VUE's guidance is that your ID should be issued by the country you are testing in. If your primary ID is not Australian, take your passport plus a second ID.",
      "At the centre, expect a photograph and an electronic signature at the desk.",
      "Arrive at least 15 minutes early. For an online sitting, check-in opens up to 30 minutes before and arriving more than 15 minutes late means you cannot test.",
      "Take the confirmation email if you have it, and leave your phone, notes and watch in the locker. Nothing goes to the desk with you.",
    ],
  },

  {
    id: "exam",
    title: "The exam itself",
    objective: "—",
    why: "Knowing the shape stops the clock surprising you.",
    table: {
      head: ["", ""],
      rows: [
        ["Questions", "Up to 90"],
        ["Time", "90 minutes"],
        ["Score", "100 to 900 scaled, 675 to pass Core 1"],
        ["Domain weights", "Hardware 25%, Troubleshooting 28%, Networking 23%, Mobile 13%, Virtualization and cloud 11%"],
      ],
    },
    notes: [
      "A minute a question. Performance-based questions come first and eat time, so if one stalls you, flag it and move on rather than spending ten minutes on one mark.",
      "There is no penalty for a wrong answer. Never leave one blank.",
      "Read for the qualifier: FIRST, MOST likely, BEST, and Select TWO. Most lost marks are a right fact answering the wrong question.",
      "On Select TWO, a wrong tick cancels a right one. Pick two or stop at the one you are sure of.",
      "Troubleshooting is the heaviest domain at 28%, and Networking at 23% is the one these papers say you are weakest on. Those two are over half the exam.",
    ],
  },
];

/**
 * The shortest list worth reading in the car park: pure numbers, where a
 * minute of recall now is a mark later. Everything here also appears in a
 * section above, so this is a second pass and not new material.
 */
export const FINAL_PASS: { fact: string; recall: string }[] = [
  { fact: "RDP", recall: "3389" },
  { fact: "SMB/CIFS", recall: "445" },
  { fact: "HTTP, HTTPS", recall: "80, 443" },
  { fact: "DNS, DHCP", recall: "53, and 67 server 68 client" },
  { fact: "POP3, IMAP", recall: "110 takes mail off, 143 leaves it on" },
  { fact: "SSH, Telnet, SMTP", recall: "22, 23, 25" },
  { fact: "FTP, LDAP, NetBIOS", recall: "20-21, 389, 137-139" },
  { fact: "RAID minimum drives", recall: "0 and 1 need 2, 5 needs 3, 6 and 10 need 4" },
  { fact: "RAID failures survived", recall: "0 none, 1 and 5 one, 6 two, 10 one per mirror" },
  { fact: "RAID usable capacity", recall: "0 all, 1 and 10 half, 5 is n-1, 6 is n-2" },
  { fact: "Subnet blocks", recall: ".192 is 64, .224 is 32, .240 is 16. Hosts are block minus 2" },
  { fact: "APIPA", recall: "169.254.x.x means no DHCP lease was received" },
  { fact: "SPF, DKIM, DMARC", recall: "all TXT records. There is no SPF record type" },
  { fact: "2.4 GHz clear channels", recall: "1, 6 and 11, at 20 MHz" },
  { fact: "Twisted pair limit", recall: "100 metres" },
  { fact: "Laser process", recall: "process, charge, expose, develop, transfer, fuse, clean" },
  { fact: "Troubleshooting step 1", recall: "identify the problem, gather information. Never replace a part first" },
  { fact: "Select TWO", recall: "a wrong tick cancels a right one" },
  { fact: "Blank answers", recall: "no penalty for wrong, so never leave one blank" },
];

/** Sections that bear on an objective, for pointing a weak result at them. */
export function sectionsFor(objective: string): CramSection[] {
  return CRAM.filter((s) => s.objective === objective);
}
