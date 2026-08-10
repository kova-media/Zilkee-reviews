import { company } from "./company";
import type { FaqCategoryOption, FaqItem } from "./types";

/**
 * Questions buyers actually ask, answered from Zilkee's published
 * product and support documentation.
 *
 * The returns answer deliberately does not restate a window. The
 * storefront currently publishes two different ones (7 days on the FAQ
 * page, 90 days on the refund policy) alongside a "lifetime" guarantee
 * badge, and repeating any of them here would just add a fourth surface
 * to an existing contradiction. It points at support instead, and says
 * why.
 */

export const faqs: FaqItem[] = [
  {
    id: "what-is-it",
    question: "What actually arrives when I order?",
    answer:
      "The product comes in two parts. The converter is the hardware that connects a bare drive to your computer over USB, with SATA and IDE ports built in. The Zilkee Recovery Wizard is the software that scans the drive and finds your files; a download link is emailed with your order. In the box: the converter, a 12V 2A power supply, a male-to-male USB 3.0 cable and a 4-pin Molex connector. You choose your plug type — US, UK, EU or AU — at checkout.",
    category: "buying",
    provenance: "supplied",
  },
  {
    id: "what-recovers",
    question: "What can it recover, and what can't it?",
    answer:
      "Usually recoverable: deleted files, quick-formatted drives, damaged file systems, and drives taken out of computers that no longer start. Not recoverable by any software: data that has been overwritten, physically damaged drives that click or grind, drives encrypted with BitLocker where nobody has the recovery key, and deleted files on an SSD, where TRIM clears the blocks in the background. No recovery product can promise every file back, and any that does is worth treating carefully.",
    bullets: [
      "Deleted files — deleting removes the index entry, not the data. Until something writes over those sectors it can be rebuilt.",
      "Formatted drives — a quick format rewrites the index, not the data area.",
      "Damaged file systems — drives that won't boot, won't mount, or ask to be formatted usually still hold intact data behind a broken index.",
      "Drives from dead computers — the computer does not need to work for the converter to reach the drive.",
    ],
    footnote:
      "When the folder structure is gone, recovered files can come back named FILE0007.JPG rather than their original names. The contents are intact, but you may have sorting to do.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "which-drives",
    question: "Will it work with my drive?",
    answer:
      "SATA and IDE ports are built into the converter, so 2.5-inch laptop drives and SSDs, 3.5-inch desktop drives, and 2.5-inch and 3.5-inch IDE/PATA drives from before 2005 all connect without extra parts. CD, DVD and Blu-ray drives are supported. USB sticks, SD cards and external drives are scanned by the software directly and need no converter. Not supported: thin green M.2 / NVMe sticks and phones, which take different Zilkee adapters. Works with Windows 11 through XP, macOS and Linux, with no drivers.",
    footnote: `If you are not sure which drive you have, email a photo of it to ${company.supportEmail} before ordering and support will tell you which product fits — including if the answer is that none of them do.`,
    category: "compatibility",
    provenance: "supplied",
  },
  {
    id: "remove-drive",
    question: "Do I have to take the drive out of my computer?",
    answer:
      "Only if it is still inside one. The converter connects to a bare drive, and the Recovery Wizard walks you through identifying your drive and safely removing it from an old computer. USB sticks, SD cards and external drives need no disassembly.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "password-protected",
    question: "Can I get files off a password-protected computer?",
    answer:
      "Yes. A login password protects the computer, not the hard drive, so connected directly to the converter the drive reads normally. Full-disk encryption is different: if the drive asks for a recovery key or mentions BitLocker, no device or program can open it without the original key. That key is usually saved in the owner's Microsoft account at account.microsoft.com/devices/recoverykey, and for a work computer the company's IT team may hold it.",
    category: "privacy",
    provenance: "supplied",
  },
  {
    id: "privacy",
    question: "Do my files get uploaded anywhere?",
    answer:
      "No. The Recovery Wizard runs locally on your own computer. Nothing is uploaded, no account is required, and no copy of your data is sent to Zilkee.",
    category: "privacy",
    provenance: "supplied",
  },
  {
    id: "how-long",
    question: "How long does a scan take?",
    answer:
      "A healthy drive is browsable in seconds. A deeper scan for deleted or formatted files can take a few hours. You can leave it running — just do not unplug the drive while it is working.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "not-detected",
    question: "My computer isn't finding the drive. What now?",
    answer:
      "Try a different USB port, plugged straight into the computer rather than a hub. Restart with the converter still connected and switched on. Check every cable between the drive and the converter is pushed all the way in. For large desktop IDE drives, check the 4-pin power cable — the drive will not spin up without it. If there is no blue light, unplug the power adapter, wait ten seconds, reconnect it firmly at both ends and try a different outlet. If the blue light is on but the drive still does not appear, the Wizard can often still reach it.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "windows-warning",
    question: "Windows shows a blue warning when I open the Wizard",
    answer:
      "A blue box reading \"Windows protected your PC\" is expected — the Wizard is signed by Zilkee. Click More info, then Run anyway. On a Mac, right-click the file and choose Open, then Open again.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "never-format",
    question: "Windows is asking me to format the drive. Should I?",
    answer:
      "No. Formatting can erase the very files you are trying to get back. Close that message and open the Recovery Wizard instead. The same applies more generally: stop using a drive as soon as you notice files missing, because anything newly written to it can overwrite what you are trying to recover.",
    category: "using",
    provenance: "supplied",
  },
  {
    id: "subscription",
    question: "Is this a subscription?",
    answer:
      "No. One payment, no recurring fee, no per-gigabyte charge, and no limit on how many drives you recover.",
    category: "buying",
    provenance: "supplied",
  },
  {
    id: "shipping",
    question: "How does shipping and tracking work?",
    answer:
      "Orders are processed within 48 hours and ship insured with a tracking number. Shipping within the US is free to the lower 48; international shipping is priced at checkout by destination. US Standard runs 5–7 days, US Express 2–5 days, and International Standard 8–15 days. You receive a tracking email once the order is dispatched. International customers are responsible for any duties or import taxes, which vary by country.",
    category: "buying",
    provenance: "supplied",
  },
  {
    id: "returns",
    question: "What happens if it doesn't work for me?",
    answer:
      "Contact support with your order number and they will troubleshoot with you first. On returns: the storefront currently publishes more than one return window, and the refund policy carries exclusions that the guarantee wording does not mention. Rather than add another version here, ask support in writing for the terms that apply to your order and keep their reply. This answer will be replaced with the specific terms once the published policies agree with each other.",
    footnote:
      "Being told this plainly is more useful than a confident number that turns out to be contradicted at the point you need it.",
    category: "returns",
    provenance: "unverified",
  },
  {
    id: "when-not-to-buy",
    question: "Is there a case where I shouldn't buy this?",
    answer:
      "Yes, several. A drive that clicks or grinds is physically damaged and needs a specialist with lab equipment, not a converter — turn it off, because running it further makes recovery harder. Data that has already been overwritten is gone. A BitLocker-encrypted drive with no recovery key cannot be opened by any product. M.2 / NVMe drives and locked phones need different hardware. If support tells you the product will not help in your case, that is the honest answer rather than a sales objection.",
    category: "buying",
    provenance: "supplied",
  },
];

/** Labels belonging to the accordion itself rather than to any question. */
export const faqCopy = {
  filterGroupLabel: "Filter questions by topic",
} as const;

export const faqCategories: FaqCategoryOption[] = [
  { id: "all", label: "All questions" },
  { id: "buying", label: "Before buying" },
  { id: "using", label: "Using it" },
  { id: "compatibility", label: "Compatibility" },
  { id: "privacy", label: "Privacy" },
  { id: "returns", label: "Returns" },
];
