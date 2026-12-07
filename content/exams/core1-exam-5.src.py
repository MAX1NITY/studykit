"""
Core 1 Practice Exam 5.

Written fair from the start: a correct option is marked with "*" and the
builder shuffles and indexes it, and it rejects any question whose correct
option runs far longer than its distractors.

Ports appear only from the fourteen entries named in objective 2.1. Earlier
papers used 587, 993, 161, 123 and 69 as correct answers, which are real ports
the exam does not ask about. Here they appear as distractors only.

Two of the four performance-based questions aim at the objectives the sat
papers scored worst on: networking tools and storage.
"""

PAPER_ID = "core1-exam-5"
TITLE = "Core 1 Practice Exam 5"
SEED = 220_1201_5

QUESTIONS = []


def q(id, objective, difficulty, stem, options, explanation, kind="single"):
    QUESTIONS.append(
        dict(
            id=id,
            kind=kind,
            objective=objective,
            difficulty=difficulty,
            stem=stem,
            options=options,
            explanation=explanation,
        )
    )


def ordering(id, objective, difficulty, stem, steps, explanation):
    QUESTIONS.append(
        dict(
            id=id,
            kind="ordering",
            objective=objective,
            difficulty=difficulty,
            stem=stem,
            steps=steps,
            explanation=explanation,
        )
    )


def matching(id, objective, difficulty, stem, pairs, explanation, diagram=None):
    QUESTIONS.append(
        dict(
            id=id,
            kind="diagram" if diagram else "matching",
            objective=objective,
            difficulty=difficulty,
            stem=stem,
            pairs=pairs,
            diagram=diagram,
            explanation=explanation,
        )
    )


# =========================================================== 1.0 Mobile (12)

q("e5q001", "1.1", 2,
  "A laptop's battery has swollen enough to lift the trackpad away from the chassis. What should the technician do?",
  ["*Stop using it, and arrange disposal of the battery as hazardous waste",
   "Compress the battery back into place and continue using the laptop",
   "Run a full discharge cycle to bring the battery back to its normal size",
   "Replace the trackpad assembly and leave the battery where it is"],
  "A swollen lithium-ion cell is a fire risk and the swelling is not reversible. The machine comes out of service and the battery goes to hazardous waste, never in the general bin.")

q("e5q002", "1.1", 3,
  "A technician must replace the keyboard on a laptop that is still under warranty. What should be checked before starting?",
  ["*Whether opening the chassis voids the remaining warranty cover",
   "Whether the display panel matches the replacement keyboard",
   "Whether the battery has been charged to its full capacity",
   "Whether the operating system has any pending updates"],
  "Many makers void cover for user-opened chassis. Checking the warranty first can mean the repair costs nothing and is done by the maker instead.")

q("e5q003", "1.1", 3,
  "A laptop runs noticeably hotter and its fan is constant after a recent disassembly for cleaning. Which is the MOST likely cause?",
  ["*The heat pipe was refitted without replacing the thermal paste",
   "The battery was reseated into the wrong connector on the board",
   "The wireless card was fitted into the slot meant for storage",
   "The display cable was routed outside its channel in the lid"],
  "Thermal paste is a one-use layer. Separating the cooler and refitting it without fresh paste leaves an air gap, so heat does not reach the pipe and the fan compensates.")

q("e5q004", "1.1", 2,
  "Which component in a laptop is the MOST likely to be replaceable without opening the main chassis on current designs?",
  ["*The storage drive or memory, where a service hatch is fitted",
   "The processor, which is normally socketed on the underside",
   "The display panel, which detaches from the outside of the lid",
   "The system board, which slides out from the rear of the case"],
  "Where a service hatch exists it covers memory and storage. Processors in laptops are usually soldered, and a panel or board replacement means opening the machine.")

q("e5q005", "1.2", 2,
  "A user needs to connect a wired headset to a phone that has only a USB-C port. Which accessory is required?",
  ["*A USB-C to 3.5 mm adapter with a digital to analogue converter",
   "A USB-C to USB-A cable with a powered hub attached",
   "A Bluetooth transmitter paired to the handset over NFC",
   "A USB-C extension lead with an inline volume control"],
  "USB-C carries digital audio, so an analogue headset needs conversion. A passive adapter works only where the port itself supports analogue audio.")

q("e5q006", "1.2", 3,
  "A field worker needs a tablet to capture signatures and read supplier barcodes. Which two accessories suit the task? (Select TWO.)",
  ["*An active stylus that the tablet's digitizer recognises",
   "*A camera-based or laser barcode scanner attachment",
   "A second charging cable kept in the vehicle for the day",
   "A larger capacity memory card for storing the records",
   "A protective case rated for drops onto a hard floor"],
  "A signature needs a stylus the digitizer can track, and barcodes need a scanner. The other three are sensible to have but neither captures a signature nor reads a barcode.",
  kind="multiple")

q("e5q007", "1.2", 2,
  "What does a docking station provide that a simple port replicator typically does not?",
  ["*Its own power supply, so it charges the laptop as well as expanding ports",
   "A wireless connection between the laptop and its attached peripherals",
   "An internal drive bay that the laptop mounts as extra local storage",
   "A second processor that shares the workload with the laptop's own"],
  "A dock carries its own power and charges the machine over the same connection. A port replicator only multiplies ports and leaves charging to the laptop's own adapter.")

q("e5q008", "1.2", 3,
  "A phone is to make contactless payments at a terminal. Which technology does this use?",
  ["*Near-field communication, which works at a few centimetres",
   "Bluetooth Low Energy, which pairs the phone to the terminal",
   "Infrared, which needs the phone aimed at the terminal's sensor",
   "Wireless networking, which routes the payment through the till"],
  "Contactless payment is NFC. Its very short range is a security property: the phone has to be held at the terminal rather than merely be nearby.")

q("e5q009", "1.3", 3,
  "A user's company email stops syncing on their phone after the organisation moves to a new mail platform. Which should the technician check FIRST?",
  ["*The account's incoming and outgoing server settings on the phone",
   "The amount of free storage remaining on the phone's drive",
   "The brightness and screen timeout configured on the device",
   "The version of the operating system installed on the phone"],
  "A platform move changes the server names and sometimes the authentication method. The account settings are where that shows up, and nothing else listed would stop only mail from syncing.")

q("e5q010", "1.3", 3,
  "Staff must reach internal systems from their phones over the public internet, with the traffic protected in transit. Which should be configured?",
  ["*A virtual private network profile on each device",
   "A stronger passcode policy applied to each device",
   "A separate wireless network for the mobile devices",
   "An automatic screen lock after a short idle period"],
  "A VPN encrypts the traffic between phone and network. Passcodes and screen locks protect the device if it is lost; neither protects data crossing the internet.")

q("e5q011", "1.3", 2,
  "A phone is set up to use a nearby laptop's internet connection over a cable. What is this arrangement called?",
  ["*Tethering, with the laptop sharing its connection to the phone",
   "Roaming, with the phone using a partner carrier's network",
   "Bridging, with the phone joining the laptop's local network",
   "Pairing, with the phone and laptop exchanging stored keys"],
  "Sharing one device's connection with another is tethering, whether over cable, Bluetooth or a hotspot. Roaming is using another carrier's network altogether.")

q("e5q012", "1.3", 4,
  "A company wants to erase company data from a lost phone without touching the employee's own photographs. Which approach supports this?",
  ["*Containerisation, which keeps work data in a separate managed space",
   "Full device encryption, which protects the storage while at rest",
   "A remote lock, which prevents anyone from unlocking the handset",
   "A longer passcode, which makes the device harder to guess into"],
  "A selective wipe needs the work data kept separately in the first place. Encryption and locks protect everything equally and cannot distinguish company data from personal data.")


# ======================================================= 2.0 Networking (21)

q("e5q013", "2.1", 2,
  "A technician must allow staff to reach an internal web application over an encrypted connection. Which port should be permitted?",
  ["*443", "80", "389", "25"],
  "HTTPS is TCP 443. Port 80 carries the same traffic unencrypted, 389 is LDAP directory lookups and 25 is outbound mail.")

q("e5q014", "2.1", 3,
  "A helpdesk team must connect to users' Windows desktops and see the screen. Which port must be open to those machines?",
  ["*3389", "445", "137", "22"],
  "Remote Desktop uses 3389. Port 445 is SMB file sharing, 137 is legacy NetBIOS naming and 22 is SSH, which gives a command line rather than a desktop.")

q("e5q015", "2.1", 3,
  "A file server must publish shared folders to current Windows clients. Which two ports relate to Windows file sharing? (Select TWO.)",
  ["*445 for SMB on current clients",
   "*137 to 139 for the legacy NetBIOS service",
   "161 for collecting statistics from the server",
   "110 for downloading messages from a mailbox",
   "23 for an unencrypted command line session"],
  "Modern SMB runs on 445 alone, and 137 to 139 is the legacy NetBIOS set that older clients used. The others belong to monitoring, mail retrieval and remote command lines.",
  kind="multiple")

q("e5q016", "2.2", 2,
  "A warehouse needs wireless coverage across a large open floor with thick concrete walls at the edges. Which band gives the best reach?",
  ["*2.4 GHz, which penetrates obstacles better than the higher bands",
   "5 GHz, which carries more data on each of its wider channels",
   "6 GHz, which has the least interference from older equipment",
   "60 GHz, which is used for very high bandwidth short links"],
  "Lower frequencies travel further and through more material. 2.4 GHz trades speed for reach, which is the right trade where coverage over distance matters most.")

q("e5q017", "2.2", 3,
  "Two access points in neighbouring rooms are both set to channel 6 on the 2.4 GHz band, and users report poor speeds. What should the technician do?",
  ["*Move one of them to channel 1 or channel 11",
   "Move one of them to channel 7 to separate them",
   "Raise the transmit power on both access points",
   "Set both access points to a 40 MHz channel width"],
  "On 2.4 GHz only channels 1, 6 and 11 do not overlap. Channel 7 still overlaps 6, raising power makes the collision worse, and wider channels use more of the band.")

q("e5q018", "2.2", 3,
  "Which wireless technology is designed for very short range identification, such as a tag read by a handheld scanner at a distance of a few metres?",
  ["*RFID, which reads tags that may carry no power of their own",
   "NFC, which needs the devices almost touching to communicate",
   "Bluetooth, which pairs two devices for a continuing session",
   "Infrared, which needs a clear line of sight between devices"],
  "RFID reads tags at a short distance, and passive tags draw their power from the reader. NFC is a form of RFID but works only at a few centimetres.")

q("e5q019", "2.3", 3,
  "Which server role hands a client its address, subnet mask, gateway and DNS servers automatically?",
  ["*A DHCP server, which leases the settings to each client",
   "A DNS server, which resolves names into network addresses",
   "A proxy server, which fetches web content on a client's behalf",
   "A file server, which publishes shared folders to the network"],
  "DHCP leases the whole configuration. DNS resolves names once a client already has an address, and the other two serve content rather than configuration.")

q("e5q020", "2.3", 3,
  "A business wants web requests from staff logged and filtered against a list of blocked sites. Which should be deployed?",
  ["*A proxy server that staff browsers send their requests through",
   "A print server that queues jobs for the office's shared devices",
   "A mail server that accepts and relays the organisation's email",
   "A file server that holds the shared folders for each department"],
  "A proxy sits between the browser and the internet, which is what makes logging and filtering possible. The others serve printing, mail and files.")

q("e5q021", "2.3", 4,
  "A technician must add a record so that mail for a domain is delivered to a new provider's servers. Which record type should be changed?",
  ["*MX", "A", "CNAME", "TXT"],
  "MX records name the mail servers that accept mail for a domain, with a priority on each. A and CNAME point names at addresses or other names, and TXT holds free text such as SPF.")

matching("e5q022", "2.4", 3,
  "A technician is annotating a network diagram. Match each address to what it indicates about the host that holds it.",
  [("169.254.14.7", "The host self-assigned because no DHCP lease arrived"),
   ("192.168.1.40", "A private address, typical of a home or small office"),
   ("10.22.6.9", "A private address from the largest of the private ranges"),
   ("127.0.0.1", "The host itself, used to test its own network stack"),
   ("172.20.3.8", "A private address from the 172.16 to 172.31 range")],
  "An address usually is the diagnosis. 169.254 means DHCP was never reached, 127.0.0.1 never leaves the machine, and the three private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.")

q("e5q023", "2.4", 4,
  "A host is configured as 192.168.10.100 with a mask of 255.255.255.224. Which address is on the same subnet?",
  ["*192.168.10.120", "192.168.10.130", "192.168.10.64", "192.168.10.200"],
  "A .224 mask gives blocks of 32, so the ranges are 96 to 127 and 128 to 159. .100 and .120 both fall in 96 to 127. The others sit in later blocks.")

q("e5q024", "2.4", 3,
  "What is the purpose of a default gateway in a host's network configuration?",
  ["*It receives traffic addressed outside the host's own subnet",
   "It translates host names into the addresses they stand for",
   "It issues addresses to the other hosts on the local subnet",
   "It filters traffic entering the network from the internet"],
  "The gateway is where a host sends anything it cannot deliver locally. Name resolution is DNS, address leasing is DHCP, and filtering is the firewall's job.")

q("e5q025", "2.5", 3,
  "Which device forwards traffic between two different networks and holds a routing table?",
  ["*A router, which decides the path between separate networks",
   "A switch, which forwards frames within one local network",
   "A hub, which repeats every signal out of all of its ports",
   "A repeater, which extends the reach of a single segment"],
  "Routing between networks is a router's defining job. A switch forwards inside one network, and hubs and repeaters simply pass signals along.")

q("e5q026", "2.5", 3,
  "An office is fitting wireless access points in ceilings where no mains outlet exists. Which should be used to power them?",
  ["*Power over Ethernet, delivered along the existing data cable",
   "A longer mains lead run through the ceiling to each device",
   "A battery fitted inside each access point and swapped weekly",
   "A separate low voltage cable run alongside the data cable"],
  "Power over Ethernet carries power and data on one cable, which is why it suits ceilings and outdoor mounts. It needs a PoE switch or an injector at the other end.")

q("e5q027", "2.6", 3,
  "A technician has just installed a new SOHO router. Which action does the MOST to secure it?",
  ["*Change the default administrator password on the device",
   "Change the wireless network name to something less obvious",
   "Disable the broadcasting of the wireless network's name",
   "Move the router to a more central position in the building"],
  "Default administrator credentials are published and are the first thing an attacker tries. A hidden or renamed network is trivially discovered and protects nothing.")

q("e5q028", "2.6", 4,
  "A user hosts a game server on a desktop and external players cannot reach it. Which router feature should be configured?",
  ["*Port forwarding, sending the inbound port to that host's address",
   "A longer lease time, so the host keeps its address for longer",
   "Quality of service, so the game's traffic is given priority",
   "A guest network, so visiting players connect to it separately"],
  "Inbound connections need the router told which internal host to send that port to. A reservation keeps the address stable, but on its own it forwards nothing.")

q("e5q029", "2.6", 3,
  "Which wireless security setting should be chosen on a current SOHO router where every client supports it?",
  ["*WPA3, which is the strongest of the options offered",
   "WPA2 with TKIP, which suits a mix of older clients",
   "WEP, which every wireless client has long supported",
   "An open network with the name no longer broadcast"],
  "WPA3 is the current standard. WEP is broken, TKIP is deprecated, and an unadvertised open network is still open to anyone who looks for it.")

q("e5q030", "2.7", 3,
  "A rural property has no cable or fibre, and needs a connection with the lowest possible delay for video calls. Which option is the best fit?",
  ["*Low earth orbit satellite, which has far less delay than geostationary",
   "Geostationary satellite, which covers the widest possible area",
   "Dial-up over the existing telephone line already at the property",
   "A cellular hotspot shared from a handset for the whole household"],
  "Delay on a satellite link is mostly the distance travelled. A low orbit cuts that distance dramatically, which is what makes interactive use workable.")

q("e5q031", "2.7", 2,
  "What distinguishes a wide area network from a local area network?",
  ["*It links sites across a geographic distance rather than one site",
   "It carries more data than any local network is able to carry",
   "It uses only fibre, where a local network uses only copper",
   "It needs no addressing, because every site is already known"],
  "The distinction is geographic reach. A WAN joins separated sites, usually over links a third party provides, while a LAN serves one site.")

matching("e5q032", "2.8", 3,
  "A cabling job is shown below. Match each lettered point to the tool the technician needs there.",
  [("A", "Punchdown tool, to seat the loose wires into the panel"),
   ("B", "Toner probe, to find which run in the bundle is which"),
   ("C", "Loopback plug, to test the port with nothing to plug in"),
   ("D", "Crimper, to fit a connector onto the bare end of the lead"),
   ("E", "Cable tester, to confirm each pin reaches its pin")],
  "The crimper and the punchdown differ by what they terminate into: a plug on the end of a lead, or wires into a panel or jack. The tester asks whether a cable is wired correctly, the toner asks which cable it is.",
  diagram="cable-run")

q("e5q033", "2.8", 4,
  "A newly terminated wall port shows all eight conductors present and in the right positions, yet the link will not pass gigabit speeds. Which tool identifies the fault?",
  ["*A cable certifier, which measures crosstalk as well as continuity",
   "A toner probe, which identifies which cable runs to that port",
   "A loopback plug, which folds the port's output to its input",
   "A crimping tool, which attaches a fresh connector to the end"],
  "A wiremap can pass while the pairs are twisted wrongly, which is a split pair. Only a certifier measures the electrical behaviour that gigabit depends on.")


# ======================================================== 3.0 Hardware (22)

q("e5q034", "3.1", 2,
  "Which display specification describes how many times per second the panel redraws its image?",
  ["*Refresh rate, given in hertz", "Response time, given in milliseconds",
   "Contrast ratio, given as a ratio", "Resolution, given in pixel counts"],
  "Refresh rate is redraws per second. Response time is how quickly one pixel changes, and the other two describe contrast and the number of pixels.")

q("e5q035", "3.1", 3,
  "A designer needs a monitor where colour looks the same from any seat around a shared desk. Which panel type should be specified?",
  ["*IPS, which holds its colour across wide viewing angles",
   "TN, which switches fastest and costs the least to make",
   "VA, which reaches the deepest blacks of the three types",
   "CRT, which uses an electron beam to light the phosphor"],
  "IPS is specified for colour work precisely because the image does not shift with angle. TN shifts noticeably off-centre, and VA sits between the two.")

q("e5q036", "3.1", 3,
  "Why do manufacturers warn against leaving a static image on an OLED display for long periods?",
  ["*The lit pixels age unevenly and leave a permanent ghost",
   "The backlight wears out faster in the brightest areas",
   "The panel's refresh rate falls once the image stops moving",
   "The display controller overheats when the image is static"],
  "Each OLED pixel makes its own light and ages with use, so a fixed element wears its pixels faster than the rest. There is no backlight in an OLED to wear out.")

q("e5q037", "3.2", 3,
  "Which cable standard carries both video and audio over a single connector and is found on most current televisions?",
  ["*HDMI", "VGA", "DVI-D", "DisplayPort"],
  "HDMI carries video and audio together and is near universal on televisions. VGA is analogue video only, DVI-D is digital video only, and DisplayPort is common on computers rather than televisions.")

q("e5q038", "3.2", 3,
  "A run of 140 metres is needed between two buildings for a gigabit link. What should the technician specify?",
  ["*Fibre, because twisted pair is limited to about 100 metres",
   "Cat 6a, because its shielding allows longer runs than Cat 6",
   "Cat 8, because its higher category rating extends the reach",
   "Two Cat 6 runs joined with a coupler at the halfway point"],
  "Every twisted-pair category stops at about 100 metres regardless of speed rating, and Cat 8 is shorter still. A coupler does not reset the limit.")

q("e5q039", "3.2", 2,
  "Which connector is used to terminate coaxial cable for a cable internet service?",
  ["*An F connector, which screws onto the cable's threaded end",
   "An RJ45 connector, which clips into an eight-pin socket",
   "An RJ11 connector, which clips into a smaller telephone socket",
   "An LC connector, which latches into a small form factor port"],
  "Coaxial for cable service terminates in a threaded F connector. RJ45 and RJ11 are twisted pair, and LC is a fibre connector.")

q("e5q040", "3.3", 3,
  "A technician is fitting memory to a board that supports dual channel. Two modules are to hand. What gives the best performance?",
  ["*Fitting the matched pair into the two slots the manual pairs",
   "Fitting both modules into the two slots nearest the processor",
   "Fitting one module now and adding the second one later on",
   "Fitting the modules into any two slots, since order is ignored"],
  "Dual channel needs a matched pair in the slots the board pairs together, which the manual identifies and the slot colours usually show. Anywhere else falls back to single channel.")

q("e5q041", "3.3", 3,
  "Which memory type is specified for a server where a single flipped bit must be detected and corrected?",
  ["*ECC memory, supported by the board and processor",
   "Dual channel memory, fitted as a matched pair",
   "Memory with the fastest rated transfer speed",
   "Memory with a heat spreader fitted to each module"],
  "Error correcting code memory detects and corrects single-bit errors. Channels and clock speed affect throughput, and a heat spreader affects temperature.")

q("e5q042", "3.3", 4,
  "A workstation will not post after a memory upgrade, although the modules are the right generation and are seated. Which should be checked next?",
  ["*The board's supported capacity and the slots it populates first",
   "The wattage rating of the power supply fitted to the machine",
   "The version of the operating system installed on the drive",
   "The thermal paste between the processor and its heat sink"],
  "Boards have a maximum capacity per slot and a required order for populating them. Exceeding either, or filling the wrong slot first, stops the post before any software runs.")

matching("e5q043", "3.4", 3,
  "A motherboard's storage connectors and two drives are shown below. Identify the item at each lettered position.",
  [("A", "M.2 slot, for a drive that mounts flat on the board"),
   ("B", "SATA data connector, carrying data to a drive"),
   ("C", "SATA power connector, from the power supply"),
   ("D", "A solid state drive, which has no moving parts"),
   ("E", "A mechanical hard drive, with platters and a head")],
  "M.2 carries power and data in one slot, which is why an M.2 drive needs no cables at all. SATA needs two separate connections, one from the board and one from the power supply.",
  diagram="storage-bay")

q("e5q044", "3.4", 3,
  "Which storage interface allows a solid state drive to use the PCIe bus rather than being limited by SATA speeds?",
  ["*NVMe", "SCSI", "eSATA", "IDE"],
  "NVMe was designed for solid state drives on the PCIe bus and is several times faster than SATA. The other three are older interfaces at or below SATA speeds.")

q("e5q045", "3.4", 4,
  "An array of four 6 TB drives is configured as RAID 6. How much usable capacity results?",
  ["*12 TB", "24 TB", "18 TB", "6 TB"],
  "RAID 6 keeps two drives' worth of parity, so usable capacity is n minus 2. Four 6 TB drives leave two drives of data, which is 12 TB.")

q("e5q046", "3.5", 3,
  "Which motherboard form factor is the smallest of the three in common desktop use?",
  ["*Mini-ITX", "MicroATX", "ATX", "Extended ATX"],
  "Mini-ITX is the smallest at a single expansion slot. MicroATX is larger, ATX larger again, and Extended ATX is the largest of the four.")

q("e5q047", "3.5", 3,
  "A technician must clear a firmware password on a desktop so the machine can be reconfigured. Which action normally achieves this?",
  ["*Removing the CMOS battery or moving the clear jumper",
   "Reinstalling the operating system from clean media",
   "Replacing the storage drive and restoring a backup",
   "Updating the graphics driver and restarting twice"],
  "Firmware settings including the password live in CMOS, which the battery maintains. Clearing it resets them. Nothing done to the operating system touches firmware.")

q("e5q048", "3.5", 4,
  "Which firmware feature verifies the signature on boot files before allowing the system to start?",
  ["*Secure Boot", "Fast startup", "Virtualization support", "The power-on self test"],
  "Secure Boot checks that boot files are signed by a trusted authority. The self test checks hardware, and the other two affect start time and virtual machines.")

q("e5q049", "3.6", 3,
  "A technician is sizing a power supply for a desktop with a high-power graphics card. Which approach is correct?",
  ["*Total the components' draw and allow headroom above that figure",
   "Choose the highest wattage unit the case is able to accommodate",
   "Match the wattage of the unit that came with the previous build",
   "Choose any unit whose efficiency rating is Gold or better"],
  "Sizing is an arithmetic exercise plus headroom for peaks and future parts. Efficiency ratings describe waste heat rather than capacity, and a bigger number is not free.")

q("e5q050", "3.6", 3,
  "Which power supply feature reduces cable clutter by letting unused leads be left off entirely?",
  ["*A modular design, where each lead plugs into the unit",
   "An 80 Plus rating, which describes its efficiency class",
   "Active power factor correction on the unit's input side",
   "A single rail design, which combines its output rails"],
  "Modular units let the technician attach only the leads the build needs. The other three describe efficiency and electrical design rather than cabling.")

ordering("e5q051", "3.7", 3,
  "Place the steps for deploying a shared network printer to a group of users in the correct order, from first to last.",
  ["Give the printer a static address or a DHCP reservation",
   "Install the printer's driver on the print server",
   "Add the printer on the server using its address",
   "Share the printer and set the permissions for the user group",
   "Connect a client to the shared printer and print a test page"],
  "Addressing comes first, because everything after it refers to the printer by address. Sharing and permissions come before any client is pointed at it, and a test page is what proves the deployment.")

q("e5q052", "3.7", 3,
  "An office wants staff to scan documents straight into a shared folder from a multifunction device. Which must be configured on the device?",
  ["*The destination path and credentials that may write to it",
   "A duplex unit so that both sides of a sheet are captured",
   "A larger paper tray so that long documents can be fed in",
   "A higher resolution so that the scanned text stays legible"],
  "Scan to folder needs the device told where to put the file and given an account that can write there. The others affect how the scan is produced, not where it lands.")

q("e5q053", "3.7", 3,
  "Which printer type is required for printing multi-part carbon-copy forms?",
  ["*An impact printer, which strikes the paper through a ribbon",
   "A laser printer, which fuses toner onto the top sheet",
   "An inkjet printer, which sprays ink onto the top sheet",
   "A thermal printer, which heats specially coated paper"],
  "Only an impact printer presses hard enough to mark the sheets underneath. The other three act on the surface of the top sheet only.")

q("e5q054", "3.8", 3,
  "Which maintenance task is appropriate for an inkjet printer producing streaky output?",
  ["*Running the print head cleaning and alignment routine",
   "Replacing the fuser assembly inside the print engine",
   "Replacing the imaging drum and its toner cartridge",
   "Replacing the pickup rollers that feed from the tray"],
  "Streaks from an inkjet mean blocked nozzles, which the cleaning routine clears. Fusers, drums and toner belong to laser printers.")

q("e5q055", "3.8", 3,
  "How should spilt toner be cleaned from a work surface?",
  ["*With a toner vacuum, then a cloth dampened with cold water",
   "With a standard vacuum cleaner and then a dry paper towel",
   "With a cloth dampened with warm water and then dried off",
   "With compressed air to blow the powder clear of the surface"],
  "Toner fuses with heat, so warm water sets it. A household vacuum passes the fine particles straight through its filter, and compressed air spreads them through the room.")


# ============================================ 4.0 Virtualization and cloud (10)

q("e5q056", "4.1", 3,
  "A hypervisor is being chosen for a rack of servers with no other operating system installed. What does a type 1 hypervisor run on?",
  ["*The hardware directly, with no host operating system beneath it",
   "A host operating system, as one more application among others",
   "A container runtime that shares the kernel with its neighbours",
   "A remote server, with the guests displayed over the network"],
  "A type 1 hypervisor is the operating system of the machine, which is why it suits servers. A type 2 runs as an application on top of a host.")

q("e5q057", "4.1", 3,
  "A developer needs to test software on three operating systems using one workstation, keeping each installation separate. What should be used?",
  ["*Three virtual machines on a type 2 hypervisor",
   "Three partitions selected from a boot menu at startup",
   "One installation carrying three separate user accounts",
   "One machine reimaged between each of the three tests"],
  "Virtual machines keep three systems separate and available at once. Partitions mean rebooting between tests, and accounts share one operating system.")

q("e5q058", "4.1", 4,
  "Which resource must a host have enough of before additional virtual machines can be started on it?",
  ["*Memory, which cannot be oversubscribed as freely as processor time",
   "Display adapters, since each guest needs its own physical output",
   "Network cables, since each guest needs its own physical uplink",
   "Keyboards, since each guest needs its own attached input device"],
  "Guests share processor time readily but each needs its memory allocation present. Displays, networking and input are all virtualised and shared.")

q("e5q059", "4.1", 3,
  "What is the main advantage of a container over a virtual machine?",
  ["*It shares the host's kernel, so it starts faster and uses less",
   "It runs its own kernel, so it is isolated more completely",
   "It needs no host operating system of any kind beneath it",
   "It can run on hardware that supports no virtualization at all"],
  "A container shares the host kernel rather than booting its own, which is where the speed and size saving comes from. The trade is weaker isolation than a virtual machine.")

q("e5q060", "4.1", 4,
  "A virtual machine must be prevented from reaching any other system while a suspect file is examined. What should be done?",
  ["*Disconnect its virtual network adapter before opening the file",
   "Take a snapshot of the machine before the file is opened",
   "Reduce the memory assigned to the machine while it runs",
   "Move the machine's disk file onto separate physical storage"],
  "Isolation means removing the network path. A snapshot gives a way back afterwards but does nothing to stop the file reaching the network in the meantime.")

q("e5q061", "4.2", 3,
  "A business wants to pay only for the computing it actually consumes each month. Which cloud characteristic is this?",
  ["*Measured service, where consumption is metered and billed",
   "Resource pooling, where tenants share the same infrastructure",
   "Rapid elasticity, where capacity grows and shrinks on demand",
   "Broad network access, where services are reached from anywhere"],
  "Metered consumption and billing is measured service. Elasticity is the capacity changing; measured service is being charged for what was used.")

q("e5q062", "4.2", 3,
  "A company rents virtual servers and installs and patches the operating systems itself. Which service model is this?",
  ["*Infrastructure as a service", "Platform as a service",
   "Software as a service", "Desktop as a service"],
  "Renting the machines and managing the operating system upward is IaaS. A platform would hide the operating system, and software would deliver a finished application.")

q("e5q063", "4.2", 3,
  "An organisation keeps sensitive records on its own hardware and runs its public website with a cloud provider. What is this arrangement called?",
  ["*A hybrid cloud", "A public cloud", "A private cloud", "A community cloud"],
  "Combining private infrastructure with public cloud services is a hybrid deployment. A community cloud is shared between organisations with a common concern.")

q("e5q064", "4.2", 4,
  "What does a cloud provider typically remain responsible for even under an infrastructure service model?",
  ["*The physical security of the data centre and its hardware",
   "The patching of the operating systems inside the tenant's servers",
   "The configuration of the firewall rules protecting each tenant",
   "The backup of the data the tenant stores on its own servers"],
  "The provider owns the building and the hardware, so physical security stays with them. Under IaaS the tenant keeps the operating system, its configuration and its data.")

q("e5q065", "4.2", 3,
  "A file stored in a cloud service can be returned to the state it was in last week. Which feature provides this?",
  ["*File versioning, which retains the earlier copies",
   "Rapid elasticity, which adds capacity as demand rises",
   "Resource pooling, which shares hardware across tenants",
   "Metered service, which bills for what has been consumed"],
  "Versioning keeps previous copies so an earlier state can be restored. The other three describe how cloud capacity is provided and charged.")


# =================================================== 5.0 Troubleshooting (25)

q("e5q066", "5.1", 3,
  "A desktop powers on, the fans spin, and there is no display and no beep. Which should the technician check FIRST?",
  ["*That the memory and graphics card are properly seated",
   "That the operating system's boot files are undamaged",
   "That the storage drive is formatted with a file system",
   "That the monitor's colour profile is set to the default"],
  "No display and no beep means the machine is not completing its self test, which is before any software runs. Reseating memory and the graphics card is the quickest check of the usual cause.")

q("e5q067", "5.1", 4,
  "A workstation locks up at random, and a memory test run overnight reports errors on one module. What should be done?",
  ["*Replace the module that the test identified as faulty",
   "Reinstall the operating system and restore the user's data",
   "Increase the memory's rated speed in the firmware settings",
   "Replace the power supply with a higher wattage model"],
  "The test has already identified the component. Raising the clock speed makes a failing module worse, and reinstalling the operating system does not fix hardware.")

q("e5q068", "5.1", 3,
  "A technician hears a repeating beep pattern at startup and the system does not boot. What should be consulted?",
  ["*The board maker's documentation for the beep code",
   "The event log recorded by the installed operating system",
   "The firmware's temperature readings taken during startup",
   "The warranty record held against the machine's serial number"],
  "Beep codes are defined by the board or firmware maker and differ between them. They sound before any operating system starts, so no event log exists yet.")

q("e5q069", "5.1", 3,
  "A desktop's clock loses the correct time and firmware settings revert to defaults after every power-off. Which part should be replaced?",
  ["*The CMOS battery on the motherboard",
   "The power supply feeding the motherboard",
   "The storage drive holding the system files",
   "The memory modules fitted to the board"],
  "The CMOS battery maintains firmware settings and the clock while the machine is unplugged. Losing both on every power-off is the classic sign it is flat.")

q("e5q070", "5.1", 4,
  "A machine shuts down under load but runs normally when idle, and its processor temperature climbs quickly. What should be checked?",
  ["*The cooler's seating, its fan, and the thermal paste beneath",
   "The storage drive's health data and its reallocated sectors",
   "The network adapter's driver version and its link speed",
   "The display resolution and the refresh rate being used"],
  "Shutting down under load with a fast temperature rise is thermal protection working. The cooler, its fan and the paste are the three things that carry heat away.")

q("e5q071", "5.2", 3,
  "A mechanical drive has begun making a repetitive clicking sound and files are slow to open. What should the technician do FIRST?",
  ["*Back up whatever can still be read from the drive",
   "Defragment the volume to reorganise the stored files",
   "Run a full surface scan with repair enabled on it",
   "Update the drive's firmware to the latest version"],
  "Clicking is mechanical failure in progress and every further hour risks the data. Copy first, diagnose second. A surface scan puts the drive under more load at exactly the wrong time.")

q("e5q072", "5.2", 4,
  "A RAID 5 array reports one failed drive and the volume is still serving data. What is the correct action?",
  ["*Replace the failed drive and let the array rebuild",
   "Delete the array and recreate it from the backup copy",
   "Convert the array to RAID 0 to restore its performance",
   "Replace every drive in the array at the same time"],
  "RAID 5 survives one failure and runs degraded until rebuilt. Replacing the failed drive restores protection. Recreating or converting the array destroys what is still there.")

q("e5q073", "5.2", 3,
  "A drive appears in firmware but the system reports no operating system found. Which is the MOST likely cause?",
  ["*The boot files or partition structure are damaged",
   "The drive's motor has seized and will not spin up",
   "The data cable has come away from the motherboard",
   "The memory has failed and cannot load the boot files"],
  "Firmware seeing the drive proves power, cable and motor are fine. What remains is the software structure that firmware hands control to.")

q("e5q074", "5.2", 4,
  "An external drive mounts and its files can be read, but nothing can be written to it. Which should be checked FIRST?",
  ["*The write-protect switch on the enclosure, and how it mounts",
   "The drive's platters, which may be physically damaged",
   "The power supply inside the external enclosure's case",
   "The length of the cable connecting it to the computer"],
  "Reading proves the drive, its power and its cable all work. A read-only state is a switch or a mount option, not a mechanical fault.")

q("e5q075", "5.3", 3,
  "A monitor displays nothing and its power light is amber rather than green. Which should be checked FIRST?",
  ["*The video cable and the input source selected on the monitor",
   "The resolution configured in the operating system's settings",
   "The colour profile applied to the monitor by the graphics driver",
   "The refresh rate the graphics card is sending to the monitor"],
  "An amber light usually means the monitor has power but no signal it recognises. The cable and the chosen input are what decide whether a signal arrives.")

q("e5q076", "5.3", 4,
  "A projector's image has gone dim with a yellow cast after several years of use. What is the MOST likely cause?",
  ["*The lamp is approaching the end of its service life",
   "The input cable has worked loose at the projector end",
   "The resolution being sent exceeds what the unit supports",
   "The room's lighting has been increased since installation"],
  "Projector lamps dim and shift colour as they age, and several years of service is the expected point. A loose cable gives artefacts rather than a gradual change.")

q("e5q077", "5.3", 3,
  "Text on a flat panel monitor looks soft and slightly blurred across the whole screen. Which should be checked?",
  ["*Whether it is running at its native resolution",
   "Whether its brightness is set above fifty percent",
   "Whether its power lead is fully seated at the rear",
   "Whether its warranty period has already expired"],
  "A flat panel has one native resolution. Anything else is scaled across a fixed grid of pixels, which is what makes lettering look soft.")

q("e5q078", "5.3", 4,
  "A laptop's built-in screen stays dark but an external monitor shows the desktop correctly. What should be checked?",
  ["*The display output toggle, then the backlight and its inverter",
   "The graphics driver, which would affect both of the displays",
   "The operating system install, which has clearly started fine",
   "The memory modules, which are shared by both of the outputs"],
  "An external display working proves the graphics hardware and the system are fine. What is left is specific to the built-in panel: the output selection, then the backlight.")

q("e5q079", "5.4", 3,
  "A phone's battery drains far faster than it used to, and the operating system reports a reduced maximum capacity. What should be done?",
  ["*Replace the battery, which has degraded with age",
   "Replace the charging cable with a higher rated one",
   "Perform a factory reset to clear the stored settings",
   "Replace the screen to reduce the device's power draw"],
  "A reduced maximum capacity is the device reporting a worn battery. Cables and resets do not restore chemistry that has aged.")

q("e5q080", "5.4", 3,
  "A phone becomes very hot and slows noticeably while navigating with the screen at full brightness in sunlight. What should the user be advised?",
  ["*Lower the brightness and let the device cool down",
   "Replace the battery, which is drawing too much current",
   "Reinstall the navigation app to clear its stored data",
   "Switch the device off and leave it off for a full day"],
  "The device is throttling to protect itself under a heavy load and a hot environment. Reducing the load and the heat restores normal speed.")

q("e5q081", "5.4", 4,
  "A phone's touchscreen responds in some areas and not others, and the fault appeared after the handset was dropped. What is the MOST likely cause?",
  ["*The digitizer has been damaged by the impact",
   "The battery has swollen and lifted the display",
   "The operating system needs its cache cleared",
   "The screen protector has trapped air beneath it"],
  "A drop followed immediately by partial touch failure points at the digitizer layer. A swollen battery develops over months, not from one impact.")

q("e5q082", "5.4", 3,
  "A phone will not connect to any wireless network although other devices connect normally, and it reports no networks found. What should be tried FIRST?",
  ["*Toggle airplane mode off and on, then restart the handset",
   "Replace the handset's wireless antenna assembly",
   "Reset the device to its original factory settings",
   "Update every application installed on the device"],
  "The cheapest reversible step comes first, and a radio that reports nothing at all is very often cleared by cycling it. A factory reset is destructive and premature here.")

q("e5q083", "5.5", 3,
  "A workstation has an address of 169.254.8.22 and cannot reach any network resource. What does this indicate?",
  ["*No DHCP server was reachable, so the host assigned its own",
   "The DNS server is unreachable, so names are not resolving",
   "The default gateway has failed, so traffic cannot leave",
   "The subnet mask is wrong, so local hosts appear remote"],
  "169.254 is APIPA, which a host uses only after DHCP fails. Checking the link, the DHCP server and the scope comes next.")

q("e5q084", "5.5", 4,
  "A user can reach internal servers by address but not by name, while other users are unaffected. Which should be checked on that machine?",
  ["*Its configured DNS servers and its local name cache",
   "Its default gateway and the route to the local subnet",
   "Its network cable and the link light on the switch port",
   "Its subnet mask and the address the adapter has leased"],
  "Addresses working proves the link, address and gateway are fine. Only name resolution has failed, which narrows it to DNS settings and the cached entries.")

q("e5q085", "5.5", 3,
  "Several users on one floor lose connectivity at the same time while the rest of the building works normally. Where should the technician look FIRST?",
  ["*The switch serving that floor and its uplink",
   "The network adapter in each affected workstation",
   "The DNS records for the servers being reached",
   "The firewall rules applied at the internet edge"],
  "The pattern locates the fault. One floor affected and the rest fine points at the equipment that floor shares, which is its switch and the uplink out of it.")

q("e5q086", "5.5", 4,
  "An intermittent connection drops only when a particular large file transfer runs, on a link that passes a continuity test. Which is the MOST likely cause?",
  ["*Interference or a marginal cable showing under sustained load",
   "A wrong subnet mask applied to the transferring workstation",
   "An exhausted DHCP scope with no free addresses remaining",
   "A missing default gateway on the file server's configuration"],
  "A fault that appears only under sustained traffic is a physical or electrical margin, not a configuration error. Configuration faults break the link consistently rather than under load.")

q("e5q087", "5.6", 3,
  "Printed pages leave a laser printer with toner that smudges when touched. Which component should be suspected?",
  ["*The fuser, which melts the toner into the paper",
   "The imaging drum, which carries the toner image",
   "The pickup roller, which feeds sheets from the tray",
   "The transfer belt, which moves toner to the sheet"],
  "If toner reaches the page in the right places but does not stay, the last step has failed. Fusing is that step.")

q("e5q088", "5.6", 3,
  "A printer repeatedly reports a paper jam although no paper is caught in the path. What should be checked?",
  ["*The paper sensors and their flags along the path",
   "The network cable connecting it to the switch",
   "The driver installed on each user's workstation",
   "The amount of toner remaining in the cartridge"],
  "A jam message with no jam means the printer is being told there is one. The sensors and the flags that trip them are what report a sheet's position.")

q("e5q089", "5.6", 4,
  "Users send jobs to a network printer and nothing prints, while a test page from the printer's own panel works correctly. Where does the fault lie?",
  ["*Between the network and the printer, such as its address or queue",
   "In the print engine, which the internal test page has exercised",
   "In the toner cartridge, which the test page has already used",
   "In the fuser assembly, which the test page has already heated"],
  "A test page from the panel exercises the engine, toner and fuser without touching the network. That it works moves the fault to addressing, the queue or the server.")

q("e5q090", "5.6", 3,
  "A page from a laser printer shows the same mark repeating at a regular interval down its length. What does this indicate?",
  ["*A damaged or contaminated roller or drum",
   "A driver set to the wrong paper size",
   "A network connection dropping during the job",
   "A toner cartridge that has run completely out"],
  "A mark that repeats at a fixed interval is a rotating part printing its own circumference. Measuring the interval identifies which roller or drum it is.")
