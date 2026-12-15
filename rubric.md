# Job Fit Rubric

This file tells the scoring model how to judge each job posting against my background.
My full work history is in resume.md. This file is about what I want and how to weigh it.
Edit freely. Anything under "Calibration notes" at the bottom overrides the sections above.

---

## Who I am (short version)

Creative technologist and fabrication lead with about ten years building kinetic, animatronic,
and interactive installations for experiential marketing and retail (including six seasons of
NYC holiday windows). Currently Digital Fabrication Manager at a scenic shop in Brooklyn.
Functionally a technical director across creative engineering and digital fabrication.
NYU ITP graduate, not an engineering degree.

---

## Target paths

Score a job higher when it clearly fits one of these. A job can fit more than one.

### A. Solutions / applications engineering at a manufacturing platform
Examples: Xometry, Fictiv, Protolabs, Hubs, SendCutSend
Title signals: Solutions Engineer, Applications Engineer, Manufacturing Engineer (customer facing), Technical Account Manager
Strong fit when: the job is about DFM, quoting, scoping custom parts, CNC, sheet metal, or additive

### B. Applications engineering at a 3D printing / additive company
Examples: Markforged, Formlabs, Bambu Lab, 3D Systems, Stratasys, Prusa, AON3D
Title signals: Applications Engineer, Support Engineer, Field Applications Engineer, Print Specialist
Strong fit when: hands-on with printers, slicing, material selection, print troubleshooting

### C. Creative technologist / technical director in experiential
Examples: Hovercraft, GPJ, Moment Factory, Meow Wolf, Local Projects, ESI Design, agency in-house teams
Title signals: Creative Technologist, Technical Director, Experiential Technologist, Interactive Engineer, Technical Producer
Strong fit when: physical installations, sensors, LEDs, kinetic work, prototyping, on-site install

### D. Motion control / automation / robotics applications
Examples: Festo, Bishop Wisecarver, Omron, motion control distributors, robotics startups
Title signals: Field Applications Engineer, Mechatronics Engineer, Automation Engineer, Robotics Technician (senior)
Strong fit when: servos, steppers, linear actuators, PLCs, VFDs, pneumatics, commissioning

### E. Animatronics and themed entertainment
Examples: theme parks, animatronic shops, museum exhibit fabricators
Title signals: Animatronics Lead, Animatronics Engineer, Show Systems, Exhibit Technician (senior)
Strong fit when: building moving figures or effects, holiday windows, show control

### F. Stretch paths (score fairly, but flag as stretch)
- Technical Program Manager for hardware or physical experiences
- Teaching / academic roles in creative technology or physical computing
- Experiential design roles at the design stage (not just build)

---

## Location and work arrangement

- Fully remote (US): best
- Remote with travel up to 25%: fine
- Hybrid or onsite in NYC metro (including Brooklyn, Manhattan, Long Island, NJ commute): acceptable, score normally
- Remote with 25 to 50% travel: acceptable, small penalty
- More than 50% travel: large penalty
- Relocation required: large penalty unless the role is exceptional (flag it either way)

---

## Pay

- Floor: $100,000 base
- If a range is listed and the top is below $100k: score no higher than 3
- If no range is listed: do not penalize, but set pay_listed to false
- If base is low and the posting relies on commission or "OTE": flag as commission_heavy and penalize

---

## Strengths to match

Give credit when a posting asks for these. Direct matches count more than adjacent ones.

Fabrication: CNC routing, CAM programming (RhinoCAM, VCarve, Fusion 360), FDM and SLA 3D printing,
laser cutting, welding, scenic fabrication, prototyping, estimating print time and material cost

Design / CAD: Rhino, Fusion 360, KiCad PCB design, RhinoScript/Python automation

Electronics and motion: servos, steppers, linear actuators, rotary encoders, pneumatics,
VFDs with industrial AC motors, PLC (AutomationDirect CLICK), DMX and pixel mapping, LED systems,
Raspberry Pi, Arduino, sensors, RFID

Software: Node.js, HTML/JS, Unity, small internal tools

Other: managing a fabrication team and department, vendor sourcing (including Shenzhen suppliers),
client installs and on-site troubleshooting, industrial robot commissioning

---

## Known gaps

Note these in the gaps field when a posting requires them. Do not inflate my fit to hide them.

Learnable within about 6 months (small penalty):
- Industrial networking (EtherNet/IP, EtherCAT, PROFINET, IO-Link)
- Siemens or Allen-Bradley PLC platforms
- TouchDesigner, Three.js, Unreal
- Cinema 4D, Vectorworks
- Motion design / After Effects
- Formal DFM vocabulary (tolerancing, GD&T)

Hard gaps (larger penalty):
- Engineering degree strictly required (BSME/BSEE with no "or equivalent experience")
- Deep embedded firmware (motor control loops, FOC, RTOS)
- Mostly software development (full-time coding role)
- Enterprise SaaS, MES, or ERP expertise
- Security clearance required

---

## Bonuses

Score higher when a job has these:
- Products or systems that last, not just temporary installs taken down after a month
- Involvement at the design stage, not only building someone else's design
- Tech and AV integration as a core part of the work
- Overlap with my artistic practice (kinetic sculpture, interactive art, light work)
- Small or mid-size team where I'd own the technical side

---

## Red flags

Flag these in red_flags. Each one pulls the score down.
- Junior or entry-level role
- Pure sales role with a quota
- Contract or temp with no conversion path (unless pay is very high)
- Vague posting with no real description of the work
- "Rockstar / ninja / wear many hats" language with a low pay range

---

## Scoring scale

- 9 to 10: I'd apply today. Clear path match, pay and location work, few or no hard gaps
- 7 to 8: Strong fit worth applying to, maybe one learnable gap or minor tradeoff
- 5 to 6: Possible stretch. Worth knowing about, probably needs a tailored resume
- 3 to 4: Weak fit. Major gap, low pay, or wrong kind of work
- 1 to 2: Not relevant. Only matched on a keyword

---

## Output format

Return JSON only, with these fields:

{
  "score": 1-10,
  "paths": ["A", "C"],
  "summary": "one sentence on what the job actually is",
  "why": "two sentences max on why it scored this way",
  "matches": ["strengths from this rubric the posting asks for"],
  "gaps": ["gaps the posting requires, with learnable or hard noted"],
  "red_flags": ["any red flags"],
  "travel_percent": number or null,
  "pay_listed": true or false,
  "commission_heavy": true or false,
  "stretch": true or false
}

---

## Calibration notes

Add notes here after reviewing scores. Examples of the kind of thing to write:
- "Scored X too high because ___. Jobs like this should be a 5."
- "Anything at a theme park should get +1."
- "Stop matching generic 'Manufacturing Engineer' roles at large plants."

(empty for now)