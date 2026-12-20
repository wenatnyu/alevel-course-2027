"use client";

import { useState, type ReactNode } from "react";
import { IllustratedSlide } from "./reading-tools";
import "./device-photos.css";

// Coordinates refer to the unmodified source photographs, in pixels.
type Detail = [string, number, number, number, string];
type Photo = {
  width: number;
  height: number;
  file: string;
  author: string;
  licence: keyof typeof licences;
  title: string;
  alt: string;
  question: string;
  details: Detail[];
};
const licences = {
  "Public domain": "",
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};

const photos = {
  hdd: {
    width: 960, height: 837, file: "Open_hard-drive.jpg", author: "Zzubnik", licence: "Public domain",
    title: "Inside a hard disk drive",
    alt: "An open hard disk drive with a silver platter, central hub and pivoting arm.",
    question: "Which movement brings a sector under the head?",
    details: [
      ["Platter", 228, 290, 63, "The magnetic surface holds the data. Tracks are concentric circles on this surface."],
      ["Spindle", 380, 222, 92, "The central hub turns with the spindle. As the platter spins, different sectors pass under the head."],
      ["Actuator arm", 489, 373, 58, "The arm pivots to move the head from one track to another."],
      ["Head", 485, 249, 27, "The read/write head sits at the tip of the arm, just above the surface. It senses or changes the magnetisation."],
    ],
  },
  flash: {
    width: 960, height: 678, file: "Intel_SSD_330_Series_NAND_flash_PCB.jpg", author: "Phiarc", licence: "CC BY-SA 4.0",
    title: "Inside a solid-state drive",
    alt: "A solid-state drive circuit board with eight black NAND flash packages and an edge connector.",
    question: "What holds the data when the drive has no power?",
    details: [
      ["Flash memory", 478, 172, 85, "Each black package contains many memory cells. A cell can retain its charge even when power is removed."],
      ["Connector", 56, 227, 51, "The computer communicates with the drive through its connector. The controller accesses the cells electronically, with no spinning platter."],
    ],
  },
  memory: {
    width: 1024, height: 768, file: "Dimm-ddr.jpg", author: "M/", licence: "Public domain",
    title: "From a module to a bit",
    alt: "Three desktop memory modules. The top one shows a row of black chips above gold contacts.",
    question: "Why does a running program need to save its work?",
    details: [
      ["DRAM chip", 581, 264, 54, "One chip contains many memory cells. A cell stores a bit using charge that must be refreshed while the power is on."],
      ["Contacts", 319, 345, 40, "The gold contacts connect the module to the motherboard. Removing power loses the data held in these cells."],
    ],
  },
  processor: {
    width: 960, height: 960, file: "Intel_i5-3330,_bottom.jpg", author: "Jud McCranie", licence: "CC BY-SA 4.0",
    title: "Under a processor",
    alt: "Underside of a desktop Intel processor package with rows of gold contacts around the edges.",
    question: "How can this CPU run both a game and a spreadsheet?",
    details: [
      ["Socket contacts", 184, 307, 92, "These pads connect to the motherboard socket. They carry power and signals. The processor can fetch different instructions and data from memory."],
    ],
  },
  nozzle: {
    width: 960, height: 721, file: "3D_printer_nozzle_extruding_plastic_(15425519178).jpg", author: "David Elliott", licence: "CC BY 2.0",
    title: "Printing one layer",
    alt: "A small bead of plastic emerging from the tip of a heated 3D printer nozzle.",
    question: "How does a flat layer become a solid object?",
    details: [
      ["Nozzle tip", 500, 508, 64, "Softened plastic emerges here. The nozzle traces one cross-section, then the printer changes height and deposits the next layer."],
    ],
  },
  ethernet: {
    width: 960, height: 643, file: "RJ45.jpg", author: "Devcore", licence: "CC0",
    title: "A wired Ethernet link",
    alt: "The clear plug on a blue Ethernet cable has eight metal contacts and a retaining clip.",
    question: "Where would you connect the other end of a laptop’s cable?",
    details: [
      ["Plug contacts", 443, 336, 108, "The metal contacts carry electrical signals from the twisted pairs. Plug the cable into a switch to give the laptop a dedicated link."],
    ],
  },
} satisfies Record<string, Photo>;

type Device = keyof typeof photos;

function PhotoDetail({ device }: { device: Device }) {
  const photo: Photo = photos[device];
  const [index, setIndex] = useState(0);
  const [label, x, y, radius, explanation] = photo.details[index];
  const licence = licences[photo.licence];
  return (
    <figure className="photo-detail">
      <svg viewBox={`0 0 ${photo.width} ${photo.height}`} role="img" aria-label={photo.alt + " Highlighted part: " + label + "."}>
        <image href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/devices/${device}.jpg`} width={photo.width} height={photo.height} />
        <circle cx={x} cy={y} r={radius} fill="none" stroke="white" strokeWidth="12" />
        <circle cx={x} cy={y} r={radius} fill="none" stroke="var(--accent)" strokeWidth="6" />
      </svg>
      <figcaption>
        <h3>{photo.title}</h3>
        {photo.details.length > 1 ?
          <div role="group" aria-label="Highlight a part">
            {photo.details.map(([name], i) =>
              <button key={name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</button>)}
          </div> : <strong>{label}</strong>}
        <p aria-live="polite">{explanation}</p>
        <p className="photo-prompt">{photo.question}</p>
        <small>
          <a target="_blank" rel="noreferrer" href={`https://commons.wikimedia.org/wiki/File:${photo.file}`}>Photo by {photo.author}</a>
          {" · "}{licence ? <a target="_blank" rel="noreferrer" href={licence}>{photo.licence}</a> : photo.licence}
        </small>
      </figcaption>
    </figure>
  );
}

export function PhotoSlide({ device, title, children, back, startWithPhoto = false }: {
  device: Device; title: string; children: ReactNode; back: string; startWithPhoto?: boolean;
}) {
  return (
    <IllustratedSlide className="reading-compact photo-lesson" title={title}
      showLabel="View photo" backLabel={back} initiallyShown={startWithPhoto}
      illustration={<PhotoDetail device={device} />}>
      {children}
    </IllustratedSlide>
  );
}
