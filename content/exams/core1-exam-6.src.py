"""
Core 1 Practice Exam 6.

Same contract as Exam 5: correct options marked with "*", indexes derived at
build time, and the builder refuses a paper whose correct options run long.

Its two diagram questions aim at the objectives the sat papers scored worst
on. RAID was 50%, so one asks the student to read four array layouts and name
them, which is the knowledge rather than the recited table.
"""

PAPER_ID = "core1-exam-6"
TITLE = "Core 1 Practice Exam 6"
SEED = 220_1201_6

QUESTIONS = []


def q(id, objective, difficulty, stem, options, explanation, kind="single"):
    QUESTIONS.append(
        dict(id=id, kind=kind, objective=objective, difficulty=difficulty,
             stem=stem, options=options, explanation=explanation))


def ordering(id, objective, difficulty, stem, steps, explanation):
    QUESTIONS.append(
        dict(id=id, kind="ordering", objective=objective, difficulty=difficulty,
             stem=stem, steps=steps, explanation=explanation))


def matching(id, objective, difficulty, stem, pairs, explanation, diagram=None):
    QUESTIONS.append(
        dict(id=id, kind="diagram" if diagram else "matching", objective=objective,
             difficulty=difficulty, stem=stem, pairs=pairs, diagram=diagram,
             explanation=explanation))


# =========================================================== 1.0 Mobile (12)

q("e6q001", "1.1", 3,
  "A laptop runs on mains power but the charge level never rises above a few percent. Which component should be suspected FIRST?",
  ["*The battery, which may no longer accept a charge",
   "The display panel, which draws the most power in use",
   "The processor, which throttles when power is limited",
   "The storage drive, which spins up whenever charging"],
  "Running on mains proves the adapter and the charging circuit deliver power. A cell that will not take a charge is what is left.")

q("e6q002", "1.1", 4,
  "A technician must fit more memory to a laptop whose specification lists soldered memory. What is the implication?",
  ["*The memory cannot be upgraded and the machine must be replaced",
   "The memory must be upgraded by the maker under its warranty",
   "The memory can be upgraded once the service hatch is removed",
   "The memory can be upgraded only with modules of the same brand"],
  "Soldered memory is part of the board. No slot exists to add to, so the only route to more memory is a different machine.")

q("e6q003", "1.1", 2,
  "Which precaution should be taken before opening a laptop to replace an internal part?",
  ["*Disconnect the mains and the internal battery before starting",
   "Charge the battery to full so the machine holds its settings",
   "Run a full backup of the operating system to external media",
   "Update the firmware so the new part is recognised on boot"],
  "Working inside a live board risks a short that destroys components. The internal battery keeps the board powered even with the mains removed, so both have to go.")

q("e6q004", "1.1", 3,
  "A laptop's trackpad has stopped responding while an attached mouse works normally. What should the technician check FIRST?",
  ["*Whether the trackpad has been disabled by a key or a setting",
   "Whether the storage drive has enough free space remaining",
   "Whether the display driver has been updated most recently",
   "Whether the battery is supplying enough current to the board"],
  "Most laptops have a key or a setting that disables the trackpad, often automatically when a mouse is attached. It costs seconds to check and is the common cause.")

q("e6q005", "1.2", 3,
  "A user needs to use a wired network at a desk with a laptop that has only USB-C ports. Which accessory is required?",
  ["*A USB-C to Ethernet adapter presenting an RJ45 socket",
   "A USB-C to HDMI adapter driving the monitor at the desk",
   "A USB-C extension lead reaching the wall port directly",
   "A USB-C to USB-A hub with additional ports for devices"],
  "An RJ45 socket has to come from somewhere, and a USB-C to Ethernet adapter provides it. No cable alone converts USB-C into a network port.")

q("e6q006", "1.2", 3,
  "Which accessory lets a tablet be used at a desk with the screen raised and a separate keyboard attached?",
  ["*A stand or folio case, used with a wireless keyboard",
   "A second charging adapter kept permanently at the desk",
   "A larger capacity memory card fitted into the tablet",
   "A screen protector fitted to reduce glare at the desk"],
  "Raising the screen needs something to hold it, and a separate keyboard needs a way to connect. The others change storage, power or the surface of the screen.")

q("e6q007", "1.2", 3,
  "What is the practical advantage of a phone supporting wireless charging?",
  ["*It charges without the port wearing from repeated use",
   "It charges considerably faster than it does over a cable",
   "It charges from a greater distance across a room or desk",
   "It charges without the handset drawing any mains power"],
  "The charging port is a mechanical part that wears. Wireless charging avoids that wear, though it is usually slower than cable and the device must sit on the pad.")

q("e6q008", "1.2", 2,
  "Which connector is standard on current Android handsets for charging and data?",
  ["*USB-C", "Micro USB", "Mini USB", "USB Type-B"],
  "USB-C is the current standard and is reversible. Micro and Mini USB are older phone connectors, and Type-B is the square connector used by printers.")

q("e6q009", "1.3", 3,
  "A user needs their phone to share its mobile connection with a laptop over wireless. Which feature should be enabled?",
  ["*A mobile hotspot on the handset",
   "Airplane mode on the handset",
   "Bluetooth pairing with the laptop",
   "Near-field communication on both"],
  "A mobile hotspot makes the phone a wireless access point sharing its cellular connection. Airplane mode does the opposite by disabling the radios.")

q("e6q010", "1.3", 4,
  "An organisation must be able to locate and erase company phones that are lost. Which should be deployed?",
  ["*A mobile device management platform enrolling each handset",
   "A stronger passcode requirement applied to every handset",
   "A virtual private network profile installed on each handset",
   "An antivirus application installed on each of the handsets"],
  "Remote location and wipe need central management with each device enrolled. Passcodes, VPNs and antivirus each protect something, but none gives remote control of a lost device.")

q("e6q011", "1.3", 3,
  "A phone cannot send or receive calls although the wireless network works normally. Which should the technician check?",
  ["*Whether the SIM is seated and the account is active",
   "Whether the storage on the handset is almost full",
   "Whether the screen brightness is set too high",
   "Whether the Bluetooth radio has been switched on"],
  "Wireless working and cellular failing separates the two radios. Calls depend on the SIM and the carrier account, neither of which affects wireless.")

q("e6q012", "1.3", 3,
  "Which synchronisation method keeps a user's contacts available on a new phone without a computer being involved?",
  ["*Synchronising to the cloud account signed in on both devices",
   "Connecting the two handsets together with a USB-C cable",
   "Copying the contacts onto a memory card and moving it",
   "Pairing the two handsets over Bluetooth and sending each"],
  "A cloud account holds the contacts centrally, so signing in on a new device pulls them down. The others all involve moving the data by hand.")


# ======================================================= 2.0 Networking (21)

q("e6q013", "2.1", 3,
  "A technician must permit a directory lookup from an application server to a domain controller, unencrypted. Which port is required?",
  ["*389", "443", "3389", "143"],
  "LDAP uses 389 for unencrypted directory lookups. 443 is HTTPS, 3389 is Remote Desktop, and 143 retrieves mail.")

q("e6q014", "2.1", 3,
  "Which protocol and port pair is used to transfer files with a dedicated control and data channel?",
  ["*FTP on 20 and 21", "SSH on 22 alone", "SMB on 445 alone", "HTTP on 80 alone"],
  "FTP is distinctive for splitting control and data across two ports, 21 for the session and 20 for the transfer. The other three use a single port.")

q("e6q015", "2.1", 4,
  "A firewall must allow a mail client to download messages and remove them from the server. Which port should be opened?",
  ["*110", "143", "25", "445"],
  "POP3 on 110 downloads messages and removes them from the server. IMAP on 143 leaves them there, and 25 sends rather than retrieves.")

q("e6q016", "2.2", 3,
  "Which wireless feature allows one transmission to carry data for several clients at the same time?",
  ["*OFDMA, introduced with 802.11ax",
   "WPA3, which replaced the older WPA2",
   "Channel bonding, which widens a channel",
   "Band steering, which moves clients to 5 GHz"],
  "OFDMA divides a channel so one transmission serves several clients, which is why 802.11ax suits dense environments. Channel bonding widens the pipe for one client at a time.")

q("e6q017", "2.2", 3,
  "A phone unlocks a hotel door by being held against the reader. Which technology is in use?",
  ["*NFC, which works only at a few centimetres",
   "Bluetooth, which pairs across several metres",
   "RFID at long range, read across the lobby",
   "Wireless networking through the hotel access point"],
  "Holding the device against the reader is the signature of NFC, whose very short range is itself the security control.")

q("e6q018", "2.2", 4,
  "Which band must a client support to use Wi-Fi 6E specifically, rather than Wi-Fi 6?",
  ["*6 GHz", "5 GHz", "2.4 GHz", "60 GHz"],
  "The E in 6E is the extension into the 6 GHz band. Wi-Fi 6 itself works on 2.4 and 5 GHz, and 60 GHz belongs to a different standard.")

q("e6q019", "2.3", 3,
  "Which service translates a human-readable name such as an intranet site into the address a client connects to?",
  ["*DNS", "DHCP", "NAT", "SMTP"],
  "DNS resolves names to addresses. DHCP issues addresses, NAT rewrites them at a boundary, and SMTP carries mail.")

q("e6q020", "2.3", 4,
  "An organisation wants staff to authenticate once and reach several internal systems without signing in again. Which service supports this?",
  ["*A directory service holding the accounts centrally",
   "A print server queuing jobs for the shared devices",
   "A file server publishing the department's folders",
   "A proxy server fetching web pages for the clients"],
  "Central authentication needs one authoritative account store, which is what a directory service provides. The other three serve printing, files and web access.")

q("e6q021", "2.3", 3,
  "What does a load balancer do in front of a group of web servers?",
  ["*It spreads incoming requests across the available servers",
   "It stores copies of the pages so servers are not contacted",
   "It encrypts the traffic between the client and the servers",
   "It resolves the site's name into the servers' addresses"],
  "A load balancer distributes requests, which gives both capacity and resilience. Caching, encryption and name resolution are jobs for other devices.")

q("e6q022", "2.4", 3,
  "What does network address translation do at the boundary of a small office network?",
  ["*It maps many private addresses onto one public address",
   "It resolves the names of hosts into their addresses",
   "It issues an address to each client as it connects",
   "It encrypts traffic leaving for the public internet"],
  "NAT lets a whole private network share one public address, which is why private ranges work at all. Naming is DNS, leasing is DHCP, and encryption is separate again.")

q("e6q023", "2.4", 4,
  "A host at 10.4.8.200 has a mask of 255.255.255.128. Which address is on the same subnet?",
  ["*10.4.8.250", "10.4.8.100", "10.4.8.127", "10.4.9.200"],
  "A .128 mask gives blocks of 128, so the ranges are 0 to 127 and 128 to 255. .200 and .250 are both in the upper block. .100 and .127 are in the lower one, and 10.4.9.200 is a different third octet.")

q("e6q024", "2.4", 3,
  "Why would a technician configure a DHCP reservation for a networked printer?",
  ["*So it always receives the same address from the server",
   "So it receives its address faster than the other clients",
   "So it is excluded from the scope and gets no address",
   "So it can be reached from outside the local network"],
  "A reservation ties an address to a device so references to it stay valid. Reaching it from outside would additionally need forwarding at the router.")

q("e6q025", "2.5", 3,
  "Which device separates two networks and decides what traffic may pass between them based on rules?",
  ["*A firewall, which permits or denies traffic by rule",
   "A switch, which forwards frames by hardware address",
   "A hub, which repeats signals to all of its ports",
   "A modem, which converts signals for the local loop"],
  "Rule-based permitting and denying is a firewall's defining job. Switches and hubs forward without judging, and a modem converts between signalling types.")

q("e6q026", "2.5", 3,
  "A technician must extend a wired network to a room 30 metres beyond the last switch, where no cabling exists. Which is the appropriate device?",
  ["*A second switch, uplinked from the existing one",
   "A hub, repeating the signal to the new room",
   "A firewall, placed between the two locations",
   "A modem, converting the signal for the run"],
  "A switch extends the network and restarts the 100 metre budget for the next run. A hub would work electrically but shares bandwidth and causes collisions.")

q("e6q027", "2.6", 4,
  "A SOHO router should stop guests on the wireless network from reaching the owner's file server. Which feature achieves this?",
  ["*A guest network isolated from the main network",
   "A longer passphrase on the main wireless network",
   "A hidden network name on the main wireless network",
   "A shorter DHCP lease on the main wireless network"],
  "Guest isolation puts visitors on a separate segment with no route to internal devices. A longer passphrase controls who joins but not what a joined guest can reach.")

q("e6q028", "2.6", 3,
  "Which setting should a technician disable on a SOHO router to stop applications opening inbound ports by themselves?",
  ["*Universal Plug and Play", "The built-in DHCP server",
   "The wireless radio on the 5 GHz band", "The router's own logging facility"],
  "UPnP lets software on the network ask the router to open ports with no administrator involved, which is convenient and a real exposure.")

q("e6q029", "2.6", 3,
  "A SOHO router's firmware is several years out of date. Why does this matter?",
  ["*Published vulnerabilities in it stay unpatched and exploitable",
   "The wireless range falls gradually as the firmware ages",
   "The router runs more slowly with each year that passes",
   "The warranty on the device is voided by old firmware"],
  "Firmware updates close known holes. An internet-facing device running firmware with published vulnerabilities is being attacked by tools that already know about them.")

q("e6q030", "2.7", 3,
  "Which connection type delivers service over the existing telephone line without preventing calls on it?",
  ["*Digital subscriber line", "Dial-up over a modem",
   "Cable over coaxial", "Fibre to the premises"],
  "DSL uses frequencies above the voice band, so calls and data share the line. Dial-up occupies the voice band and blocks calls.")

q("e6q031", "2.7", 3,
  "A technician must describe a network that covers a single building floor with a few dozen devices. Which term applies?",
  ["*A local area network", "A wide area network",
   "A personal area network", "A metropolitan area network"],
  "A LAN covers one site such as a floor or a building. A PAN is the few metres around one person, and the other two span cities or greater distances.")

ordering("e6q032", "2.8", 3,
  "Place the steps for terminating and proving a new wall port in the correct order, from first to last.",
  ["Strip the jacket back without nicking the conductors",
   "Punch the conductors into the keystone jack in the correct order",
   "Punch the far end into the patch panel to the same standard",
   "Fit the faceplate and label both ends of the run",
   "Test the finished run end to end with a cable tester"],
  "Both ends are terminated to the same standard before anything is tested, because a tester can only report on a finished run. Labelling before testing means a failure can be traced to a known run.")

q("e6q033", "2.8", 4,
  "A technician needs to see which wireless channels are busiest before siting a new access point. Which tool should be used?",
  ["*A Wi-Fi analyzer, which shows channel use and signal strength",
   "A cable tester, which checks each conductor in a run",
   "A toner probe, which identifies a cable in a bundle",
   "A loopback plug, which tests a port in isolation"],
  "Channel planning needs a view of what is already on the air, which is what a Wi-Fi analyzer gives. The other three are copper tools and say nothing about radio.")


# ======================================================== 3.0 Hardware (22)

q("e6q034", "3.1", 3,
  "Which display measurement describes how quickly a pixel changes from one state to another?",
  ["*Response time, given in milliseconds", "Refresh rate, given in hertz",
   "Brightness, given in candela per square metre", "Resolution, given as a pixel count"],
  "Response time is the per-pixel transition and is why fast panels suit motion. Refresh rate is how often the whole image is redrawn.")

q("e6q035", "3.1", 3,
  "A user wants the largest usable desktop area from one monitor. Which specification matters MOST?",
  ["*The resolution, which sets how much fits on the screen",
   "The response time, which sets how fast pixels change",
   "The contrast ratio, which sets the range of brightness",
   "The refresh rate, which sets how often it is redrawn"],
  "Resolution is the count of pixels, and pixels are what content occupies. A larger screen at the same resolution shows the same amount, only bigger.")

q("e6q036", "3.1", 4,
  "Why does a laptop screen appear dim even at maximum brightness after a knock, while the image is still faintly visible?",
  ["*The backlight has failed, leaving only ambient light on the panel",
   "The graphics driver has reset its brightness to the minimum",
   "The display cable has disconnected entirely from the board",
   "The panel has failed and is no longer receiving any signal"],
  "A faintly visible image proves the panel is still being driven. What is missing is the light behind it, so the backlight or its supply has failed.")

q("e6q037", "3.2", 3,
  "Which fibre type is specified for a link running several kilometres between sites?",
  ["*Single-mode, which carries light along one narrow path",
   "Multimode, which carries light along several paths",
   "Shielded twisted pair, which resists interference",
   "Coaxial, which carries the signal on a core conductor"],
  "Single-mode's narrow core avoids the signal spreading that limits multimode, which is what allows the much greater distance.")

q("e6q038", "3.2", 3,
  "A technician must connect a legacy projector that accepts only an analogue signal from a machine with a digital output. What is required?",
  ["*An active converter, which changes digital into analogue",
   "A passive adapter, which changes the connector shape",
   "A longer cable, which carries the signal to the unit",
   "A powered hub, which boosts the outgoing signal"],
  "Digital to analogue is a conversion, not a rewiring, so electronics are needed. A passive adapter only works where the source already offers analogue on that connector.")

q("e6q039", "3.2", 2,
  "Which cable connects an older printer directly to a computer using a square connector at the printer end?",
  ["*A USB Type-A to Type-B cable", "A USB Type-A to Type-C cable",
   "An RJ45 patch lead to the printer", "An RJ11 lead to the printer's port"],
  "USB Type-B is the squared connector used on printers and scanners. RJ45 would be a network connection and RJ11 is a telephone line.")

q("e6q040", "3.3", 3,
  "A technician finds a laptop memory module will not fit the desktop board on the bench. Why?",
  ["*A laptop uses SODIMM modules, which are physically shorter",
   "A laptop uses modules of a different generation entirely",
   "A laptop uses modules that carry no notch on their edge",
   "A laptop uses modules that run at a far lower voltage"],
  "SODIMM is a smaller form factor with fewer pins than a desktop DIMM. They are not interchangeable even where the generation matches.")

q("e6q041", "3.3", 4,
  "Why does fitting four memory modules sometimes force a board to run them at a lower speed than two would?",
  ["*The memory controller is loaded more heavily with four",
   "The modules share a fixed bandwidth that four must divide",
   "The board disables dual channel whenever four are fitted",
   "The processor reserves part of the memory for its cache"],
  "More modules mean more electrical load on the controller, and boards drop the clock to stay stable. The published maximum speed often applies to two modules only.")

q("e6q042", "3.3", 3,
  "What does the number in a specification such as DDR5-5600 describe?",
  ["*The transfer rate the module is rated to run at",
   "The capacity in gigabytes that the module holds",
   "The number of pins along the module's edge",
   "The voltage the module requires to operate"],
  "The figure after the generation is the rated transfer rate in megatransfers per second. Capacity, pin count and voltage are stated separately.")

matching("e6q043", "3.4", 4,
  "Four array layouts are shown below, with D for a data block and P for parity. Match each layout to its RAID level.",
  [("A", "RAID 0, striped across both drives with no redundancy"),
   ("B", "RAID 1, the same data written to both drives"),
   ("C", "RAID 5, striped with one parity block per stripe"),
   ("D", "RAID 10, mirrored pairs that are then striped")],
  "Reading the layout is the knowledge behind the table. Identical blocks side by side are a mirror, alternating blocks are a stripe, and a P in each row is single parity, which needs at least three drives.",
  diagram="raid-layouts")

q("e6q044", "3.4", 3,
  "Which characteristic makes a solid state drive faster than a mechanical drive for opening many small files?",
  ["*It has no seek time, since nothing has to move",
   "It spins its platters at a considerably higher rate",
   "It holds a larger cache than a mechanical drive",
   "It connects over a cable with more conductors"],
  "A mechanical drive must move a head to each location, and scattered small files mean many moves. Flash addresses any location in the same time.")

q("e6q045", "3.4", 4,
  "An array of five 2 TB drives is configured as RAID 5. What is the usable capacity?",
  ["*8 TB", "10 TB", "6 TB", "4 TB"],
  "RAID 5 spends one drive's worth of capacity on parity, so usable capacity is n minus 1. Five 2 TB drives leave four drives of data, which is 8 TB.")

q("e6q046", "3.5", 3,
  "Which processor socket type has the pins on the processor rather than in the socket?",
  ["*A pin grid array package", "A land grid array package",
   "A ball grid array package", "A single edge contact package"],
  "In a pin grid array the pins are on the chip, so a dropped processor bends its own pins. A land grid array puts them in the socket instead.")

q("e6q047", "3.5", 4,
  "A technician must enable hardware support for running virtual machines. Where is this setting found?",
  ["*In the firmware setup, under the processor's features",
   "In the operating system's display control panel",
   "In the hypervisor's own installation options",
   "On a jumper block beside the processor socket"],
  "Virtualization extensions are a processor feature switched on in firmware. A hypervisor can only use what the firmware has enabled.")

q("e6q048", "3.5", 3,
  "What is the purpose of the standoffs fitted between a motherboard and a case?",
  ["*They hold the board clear so nothing shorts against the case",
   "They conduct heat from the board into the metal of the case",
   "They earth the board to the case for electrical safety",
   "They absorb vibration from the fans fitted to the case"],
  "Standoffs keep the solder side off the metal. A missing one lets the board flex; a spare one in the wrong place shorts the board when it is screwed down.")

q("e6q049", "3.6", 3,
  "Which power supply connector has twenty-four pins and feeds the motherboard itself?",
  ["*The main ATX connector", "The EPS connector for the processor",
   "The PCIe connector for a graphics card", "The SATA connector for a drive"],
  "The 24-pin main ATX connector powers the board. EPS feeds the processor separately, and the other two feed expansion cards and drives.")

q("e6q050", "3.6", 4,
  "A power supply labelled 80 Plus Gold is running at half of its rated output. What does the rating describe?",
  ["*The proportion of input power it delivers rather than wastes",
   "The maximum wattage it is able to deliver continuously",
   "The number of years the unit is warranted to operate",
   "The loudness of its fan when the unit is under load"],
  "80 Plus ratings describe efficiency at several load points. A more efficient unit of the same wattage wastes less as heat but delivers no more power.")

q("e6q051", "3.7", 3,
  "A multifunction device must send scanned documents to users by email. Which must be configured on the device?",
  ["*An outgoing mail server and an account it may send through",
   "A higher scanning resolution for the documents produced",
   "A duplex unit so both sides of each sheet are captured",
   "A larger paper tray so longer documents can be scanned"],
  "Scan to email needs a mail server to hand the message to and credentials to authenticate with. The others affect the scan itself rather than its delivery.")

q("e6q052", "3.7", 3,
  "An office wants to stop staff printing in colour on a device that supports it. Where is this best enforced?",
  ["*In the printer's settings or the driver's defaults on the server",
   "By removing the colour cartridges from the device's carriage",
   "By asking staff to select black and white for each job",
   "By replacing the device with one that prints only in black"],
  "Policy belongs where it is applied consistently, which is the device or the shared driver. Removing cartridges can stop some devices printing at all.")

q("e6q053", "3.7", 4,
  "Which printing technology builds an object by curing liquid resin layer by layer?",
  ["*Resin printing, which uses light to harden each layer",
   "Fused deposition, which melts filament through a nozzle",
   "Laser printing, which fuses toner onto a sheet of paper",
   "Thermal printing, which heats specially coated material"],
  "Resin printing cures a liquid with light. Fused deposition is the filament method, and the other two are paper processes rather than three-dimensional printing.")

q("e6q054", "3.8", 3,
  "Which consumable is replaced as routine maintenance on a thermal printer used for shipping labels?",
  ["*The print head, which wears from contact with the labels",
   "The fuser, which melts the toner into each label",
   "The imaging drum, which carries the label image",
   "The toner cartridge, which supplies the printed marks"],
  "A thermal print head is in contact with the stock and wears. Fusers, drums and toner belong to laser printers, which thermal printers do not have.")

q("e6q055", "3.8", 3,
  "A laser printer's maintenance kit has been fitted. What should be done next?",
  ["*Reset the maintenance counter so the next interval is tracked",
   "Replace the toner cartridge so the consumables match",
   "Reinstall the printer's driver on each user's workstation",
   "Run a full calibration of the colours the device produces"],
  "The counter is what schedules the next kit, and leaving it unreset means the printer keeps reporting a service that has been done.")


# ============================================ 4.0 Virtualization and cloud (10)

q("e6q056", "4.1", 3,
  "What does a virtual machine's allocated virtual processor actually represent?",
  ["*A share of the host's physical processor time",
   "A dedicated physical core reserved for that guest",
   "A separate processor fitted to the host hardware",
   "A software emulation of a different architecture"],
  "Guests are scheduled onto the host's physical cores, which is why a host can present more virtual processors than it has cores.")

q("e6q057", "4.1", 4,
  "A technician must move a running virtual machine to another host without the service stopping. What is this called?",
  ["*Live migration between hosts in the cluster",
   "A snapshot taken before the machine is moved",
   "Thin provisioning of the machine's virtual disk",
   "A clone of the machine made on the second host"],
  "Live migration moves a running guest between hosts with the service staying up. A clone makes a second copy rather than moving the original.")

q("e6q058", "4.1", 3,
  "Why is a virtual machine useful for examining a suspicious file?",
  ["*It can be discarded afterwards and rolled back to a clean state",
   "It is unable to run the kinds of program that cause harm",
   "It encrypts anything written to its disk while it is running",
   "It has no access to processor or memory resources at all"],
  "Disposability is the value: roll back to a snapshot and the damage is gone. The guest is a real system and can be infected, which is why it is isolated first.")

q("e6q059", "4.1", 3,
  "What does a virtual switch provide inside a hypervisor?",
  ["*Network connectivity between guests and to the physical network",
   "Additional processor cores shared among the running guests",
   "Storage space that the guests mount as their own disks",
   "A console through which each guest is administered"],
  "A virtual switch is the networking layer guests attach to, bridging them to each other and to the host's physical adapters.")

q("e6q060", "4.1", 4,
  "A host has 64 GB of memory and eight guests are each allocated 8 GB. What problem should be anticipated?",
  ["*The host's own overhead leaves no memory spare for it",
   "The guests will be unable to reach the physical network",
   "The guests will each be limited to a single processor",
   "The host will refuse to run more than four guests at once"],
  "Allocating every byte leaves nothing for the hypervisor itself. Memory has to be planned with the host's own requirement subtracted first.")

matching("e6q061", "4.2", 3,
  "Match each cloud term to what it describes.",
  [("Infrastructure as a service", "Rented machines, with the tenant managing the operating system"),
   ("Platform as a service", "A managed platform, with the tenant managing only its application"),
   ("Software as a service", "A finished application, with the provider managing everything"),
   ("Hybrid cloud", "Private infrastructure combined with a public provider's services"),
   ("Community cloud", "Shared between organisations that have a common concern")],
  "The three service models differ by how far up the stack the provider's responsibility reaches. The two deployment models describe who the infrastructure is shared with.")

q("e6q062", "4.2", 3,
  "A service automatically adds capacity during a busy period and releases it afterwards. Which characteristic is this?",
  ["*Rapid elasticity", "Measured service", "Resource pooling", "Broad network access"],
  "Capacity growing and shrinking with demand is rapid elasticity. Being billed for what was used is measured service, which usually follows from it.")

q("e6q063", "4.2", 4,
  "Which risk should an organisation weigh before moving its only copy of critical data to a cloud provider?",
  ["*Losing access to it if the connection or the provider fails",
   "The data occupying more storage than it did locally",
   "The data being slower to read than from a local disk",
   "The provider charging a fixed fee rather than per use"],
  "A single copy anywhere is a single point of failure, and the connection becomes part of that. Cloud storage is not a backup unless a second independent copy exists.")

q("e6q064", "4.2", 3,
  "What does resource pooling mean in a cloud service?",
  ["*Several tenants are served from shared underlying hardware",
   "A tenant's data is copied across several regions at once",
   "A tenant may pool its monthly spending across services",
   "Several tenants are billed together under one agreement"],
  "Pooling is the provider serving many tenants from common infrastructure, which is what makes the economics work. Tenants are separated logically rather than physically.")

q("e6q065", "4.2", 3,
  "A business must keep certain records within its own country's borders. Which cloud consideration does this raise?",
  ["*Data sovereignty, which depends on where the data is stored",
   "Rapid elasticity, which depends on how demand varies",
   "Measured service, which depends on what is consumed",
   "Broad network access, which depends on connectivity"],
  "Where data physically sits determines whose law applies to it, which is why providers let a region be chosen. The other three describe capacity and billing.")


# =================================================== 5.0 Troubleshooting (25)

matching("e6q066", "5.1", 3,
  "A desktop will not power on after its supply was replaced. The new supply's connectors are shown below, so that each can be checked. Identify the connector at each lettered position.",
  [("A", "The 24-pin main connector, feeding the motherboard"),
   ("B", "The 8-pin EPS connector, feeding the processor"),
   ("C", "The 6+2 pin PCIe connector, feeding a graphics card"),
   ("D", "The SATA power connector, feeding a drive"),
   ("E", "The Molex connector, feeding older devices and fans")],
  "Pin count and shape tell them apart: 24 for the board, 8 for the processor near the socket, a splittable 6+2 for graphics, a flat wide connector for SATA drives, and the older four-pin Molex.",
  diagram="psu-connectors")

q("e6q067", "5.1", 3,
  "A desktop makes no sound and shows nothing at all when the power button is pressed, and the fans do not move. What should be checked FIRST?",
  ["*The mains lead, the wall switch and the supply's own switch",
   "The memory modules and whether they are correctly seated",
   "The operating system's boot files on the storage drive",
   "The monitor's input selection and its brightness setting"],
  "Nothing at all moving means no power is reaching the board. Checking the supply path costs seconds and explains every symptom.")

q("e6q068", "5.1", 4,
  "A workstation is stable at idle but crashes whenever a demanding application runs, and its memory passes a full test. What should be examined next?",
  ["*The power supply's capacity and the processor's temperature",
   "The operating system's user profile and its stored settings",
   "The network adapter's driver and the speed it negotiated",
   "The printer queue and the drivers installed to serve it"],
  "A fault that appears only under load points at what load changes: current draw and heat. A tested-good module has already been ruled out.")

q("e6q069", "5.1", 3,
  "After a motherboard is replaced, the machine powers on but no front panel lights work. What should be checked?",
  ["*The front panel header connections on the new board",
   "The storage drive's partition table and boot files",
   "The memory modules fitted into the new board's slots",
   "The graphics card's power leads from the supply"],
  "Front panel lights come from a small header whose pins are easy to miss on a rebuild. Nothing else listed would affect only the lights.")

q("e6q070", "5.1", 4,
  "A technician observes capacitors on a motherboard with bulged or leaking tops. What does this indicate?",
  ["*The board has failed and should be replaced",
   "The board needs its firmware reflashed to recover",
   "The memory should be replaced to restore stability",
   "The thermal paste should be renewed on the processor"],
  "Bulged or leaking capacitors are physical failure of the board. No software step recovers it, and the symptoms will worsen.")

q("e6q071", "5.1", 3,
  "A machine's fans run at full speed from the moment it is switched on and never slow down. Which is the MOST likely cause?",
  ["*A temperature sensor or fan header reporting incorrectly",
   "The storage drive running out of free space to write to",
   "The operating system applying an updated graphics driver",
   "The network adapter negotiating a slower link than usual"],
  "Fans at full from a cold start means the control loop has no usable reading, so it defaults to maximum. Nothing in software accounts for it before the system boots.")

q("e6q072", "5.2", 4,
  "A RAID 1 array has lost one drive and the replacement is fitted. What happens next?",
  ["*The array rebuilds by copying from the surviving drive",
   "The array must be recreated and restored from a backup",
   "Both drives must be replaced before the array will run",
   "The array converts itself to RAID 0 until it is rebuilt"],
  "A mirror rebuilds by copying the surviving member onto the new drive. The volume stays available throughout, though performance suffers while it copies.")

q("e6q073", "5.2", 3,
  "A solid state drive has slowed noticeably and its monitoring data shows a high count of written data. What is the MOST likely explanation?",
  ["*The drive is approaching the end of its write endurance",
   "The drive's platters have begun to slow in their rotation",
   "The drive's cable has worked loose from the motherboard",
   "The drive's partition table has become badly fragmented"],
  "Flash cells wear with writes, and a drive near its endurance limit slows and eventually goes read-only. A solid state drive has no platters to slow down.")

q("e6q074", "5.2", 4,
  "A technician must recover files from a drive that is not recognised by any machine and makes no sound at all. What is the appropriate advice?",
  ["*Send it to a data recovery specialist rather than opening it",
   "Open the drive and clean the platters before reconnecting it",
   "Place the drive in a freezer overnight and try it once more",
   "Reformat the drive and recover the files from the new volume"],
  "Opening a drive outside a clean environment destroys what is left, and reformatting destroys it deliberately. Where data matters, the drive goes to a specialist.")

q("e6q075", "5.2", 3,
  "Windows reports a drive as unallocated although it was previously in use and holds data. What should be done FIRST?",
  ["*Stop and attempt recovery before writing anything to it",
   "Create a new partition and format it ready for use",
   "Run a disk check with repair enabled on the volume",
   "Assign a drive letter to it and open it in the explorer"],
  "The data is very likely still there behind a damaged partition structure. Creating a partition or formatting writes over exactly what recovery would read.")

q("e6q076", "5.3", 3,
  "An external monitor shows a picture that is offset to one side with a black band at the edge. Which setting should be adjusted?",
  ["*The display's own position or overscan setting",
   "The operating system's colour depth setting",
   "The graphics card's installed driver version",
   "The monitor's brightness and contrast levels"],
  "Position and overscan are the monitor's own geometry controls. Colour depth, drivers and brightness do not move the image within the panel.")

q("e6q077", "5.3", 4,
  "A monitor shows a single vertical line of dead pixels that stays in place whatever is displayed. What does this indicate?",
  ["*A physical fault in the panel or its connection",
   "A driver fault that a reinstallation will correct",
   "A resolution set higher than the panel supports",
   "A refresh rate too high for the cable in use"],
  "A line that persists regardless of content is hardware, in the panel or the ribbon driving that column. Software faults change with what is drawn.")

q("e6q078", "5.3", 3,
  "Two monitors show the same image rather than extending the desktop across both. What should be changed?",
  ["*The multiple display mode, from duplicate to extend",
   "The resolution, to match on both of the monitors",
   "The cable type, so both monitors use the same one",
   "The refresh rate, to match on both of the monitors"],
  "Duplicate and extend are a single setting in the display options. Matching resolutions and cables is tidy but does not change the mode.")

q("e6q079", "5.3", 4,
  "A projector displays an image that is sharp in the centre and soft towards the edges. Which should be adjusted FIRST?",
  ["*The focus, and whether the unit squarely faces the screen",
   "The resolution the connected laptop is sending to it",
   "The brightness mode the projector is currently using",
   "The length of the video cable running to the projector"],
  "Sharp in the middle and soft at the edges is the signature of a unit at an angle to the screen, so focus and alignment come first.")

q("e6q080", "5.4", 3,
  "A phone's applications close by themselves shortly after being opened, across several different applications. What should be checked?",
  ["*The free storage and memory available on the handset",
   "The brightness level configured for the phone's screen",
   "The wireless network the handset is connected to",
   "The case fitted around the body of the handset"],
  "Several unrelated applications failing points at a shared resource rather than any one of them. Exhausted storage or memory is the usual cause.")

q("e6q081", "5.4", 3,
  "A phone's screen stays dark but it still rings when called and vibrates on a button press. What does this indicate?",
  ["*The display or its backlight has failed, not the handset",
   "The battery has failed and no longer holds any charge",
   "The operating system has stopped and needs reinstalling",
   "The cellular radio has failed and is no longer connected"],
  "Ringing and vibrating prove the device is running and connected. Only the output the user sees is missing, which isolates it to the display path.")

q("e6q082", "5.4", 4,
  "A phone reports it is charging but the percentage falls while navigation runs with the screen at full brightness. What explains this?",
  ["*The device is drawing more power than the charger supplies",
   "The battery has failed and must be replaced immediately",
   "The charging port has been damaged and should be repaired",
   "The operating system is reporting the percentage incorrectly"],
  "Navigation with a bright screen can draw more than a modest charger provides, so the balance is negative and the level falls while still charging.")

q("e6q083", "5.4", 3,
  "A user cannot pair a new wireless headset with their phone, although the headset pairs with a tablet. What should be checked on the phone?",
  ["*Whether it is already paired to its maximum number of devices",
   "Whether its storage has enough free space for the pairing",
   "Whether its screen timeout is set long enough to pair",
   "Whether its cellular data allowance has been exhausted"],
  "The headset working elsewhere moves the fault to the phone. A full pairing list is a common and easily missed cause; clearing an old entry usually fixes it.")

q("e6q084", "5.5", 4,
  "A workstation can reach hosts on its own subnet but nothing beyond it, and its address and mask are correct. What should be checked?",
  ["*Its default gateway setting and whether that device responds",
   "Its DNS servers and whether names are resolving correctly",
   "Its network cable and the link light on the switch port",
   "Its wireless passphrase and the network it has joined"],
  "Local traffic working proves the link, address and mask. Anything beyond the subnet goes via the gateway, which is the one piece left.")

q("e6q085", "5.5", 3,
  "A newly connected workstation gets no address and the switch port shows no link light at all. What should be checked FIRST?",
  ["*The patch lead and that both ends are properly seated",
   "The DHCP scope and whether it has free addresses left",
   "The DNS servers configured on the workstation itself",
   "The subnet mask applied to the workstation's adapter"],
  "No link light means no electrical connection, which is before any addressing happens. A lead or a loose connector explains it.")

q("e6q086", "5.5", 4,
  "Users report that an internal website is slow only in the afternoons, and the network shows no errors. What is the appropriate next step?",
  ["*Compare utilisation at that hour against the quiet hours",
   "Replace the switch serving the floor and watch the result",
   "Reinstall the browser on each of the affected workstations",
   "Change the DNS servers issued to the clients by the server"],
  "A fault tied to a time of day is a load pattern, and the way to confirm it is to measure then and compare. Replacing hardware on a hunch tests nothing.")

q("e6q087", "5.5", 3,
  "A laptop connects to the office wireless network near the access point but drops out at the far end of the building. What is the MOST likely cause?",
  ["*Insufficient coverage at that distance from the access point",
   "An exhausted DHCP scope with no addresses left to lease",
   "An incorrect wireless passphrase stored on the laptop",
   "A failed DNS server for that part of the organisation"],
  "A fault that correlates with distance is a coverage problem. A wrong passphrase or a failed service would fail everywhere equally.")

q("e6q088", "5.6", 3,
  "A laser printer produces pages that are entirely blank although the toner cartridge is new. What should be checked?",
  ["*Whether the sealing tape was removed from the cartridge",
   "Whether the fuser has reached its operating temperature",
   "Whether the network cable is seated at the printer's port",
   "Whether the correct paper size is selected in the driver"],
  "A new cartridge ships with a seal that must be pulled. Leaving it in place lets the printer run normally and deliver blank sheets.")

q("e6q089", "5.6", 4,
  "An inkjet printer prints with the colours noticeably shifted on every page. Which maintenance step should be tried FIRST?",
  ["*Run the printer's own head alignment and calibration",
   "Replace the printer's main logic board with a new one",
   "Reinstall the printer's driver on every workstation",
   "Replace all of the ink cartridges fitted to the device"],
  "Alignment and calibration are built in and cost nothing. Replacing hardware or all the consumables before trying them is expensive guessing.")

q("e6q090", "5.6", 3,
  "Multiple users send jobs to a shared printer and the queue grows without anything printing or erroring. Where should the technician look?",
  ["*The print spooler service on the server holding the queue",
   "The toner level in the cartridge fitted to the device",
   "The paper stock loaded into the device's main tray",
   "The driver installed on one of the users' workstations"],
  "A queue that grows and never moves is the spooler having stopped. A consumable or paper fault would report an error rather than silently queuing.")
