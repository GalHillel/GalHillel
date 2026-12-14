![Gal Hillel · Engineering notebook · Selected public work](assets/engineering-notebook.svg)

# Gal Hillel

I build backend systems, developer tools, and web products. I’m a Computer Science & Mathematics graduate from Ariel University and completed DevOps training at the Technion. At Ness Technologies I worked as an SAP systems implementor and built an internal web app for my team’s rollout tracking.

**Open to junior software engineering, DevOps, and selected freelance projects.**

[Project gallery](#project-gallery) · [Packet Arcade](#packet-arcade) · [Workbench](#workbench) · [LinkedIn](https://www.linkedin.com/in/galhillel1/)

## Project gallery

<p align="center">
  <a href="https://github.com/GalHillel/Deep#architecture-30-second-version"><img src="assets/field-guide-deep.svg" width="243" alt="Deep: Version control. Open technical notes."></a>
  <a href="https://github.com/GalHillel/synaptome/blob/main/docs/ACCEPTANCE_MATRIX.md"><img src="assets/field-guide-synaptome.svg" width="243" alt="Synaptome: Local-first tooling. Open technical notes."></a>
  <a href="https://github.com/GalHillel/teach-me-this-file/blob/main/DECISIONS.md"><img src="assets/field-guide-tutor.svg" width="243" alt="Teach Me: AI lesson engine. Open technical notes."></a>
</p>

<details>
<summary><strong>01 / Deep: What if a write gets interrupted?</strong></summary>

Deep separates content-addressed storage, history, and refs. Its write-ahead log records transaction steps so supported operations can recover after a process interruption.

[Architecture and recovery](https://github.com/GalHillel/Deep#architecture-30-second-version) · [Source](https://github.com/GalHillel/Deep)

</details>

<details>
<summary><strong>02 / Synaptome: What happens between discovery and activation?</strong></summary>

A local-first registry for coding-tool skills, agents, and MCP servers. The design keeps discovery, review, approval, installation, and activation distinct.

```mermaid
flowchart LR
  Discover --> Review --> Approve --> Install --> Activate
  Review -->|not approved| Stop
```

[Acceptance matrix and limitations](https://github.com/GalHillel/synaptome/blob/main/docs/ACCEPTANCE_MATRIX.md) · [Releases](https://github.com/GalHillel/synaptome/releases)

</details>

<details>
<summary><strong>03 / Teach Me This File: Who decides when the lesson advances?</strong></summary>

The app retrieves relevant passages and streams the tutor’s response. The model proposes a plan and grades answers, but application code checks the structured output and controls progression.

[Design decisions and trade-offs](https://github.com/GalHillel/teach-me-this-file/blob/main/DECISIONS.md) · [Source](https://github.com/GalHillel/teach-me-this-file)

</details>

<details>
<summary><strong>04 / More builds: shipped web, DevOps, and computer vision</strong></summary>

| Project | What to look for |
| :--- | :--- |
| [Shuk BaShehuna](https://www.shukbashehuna.co.il/) | A neighborhood storefront I built, with inventory and order fulfillment tools for the shop. |
| [DevOps Deploy Task](https://github.com/GalHillel/DevOps-Deploy-Task) | NGINX, HTTPS with a self-signed certificate, and scripted setup for a Technion training project. |
| [Photogrammetry capstone](https://github.com/GalHillel/Final-Project-PhotoGrammetry) | Python pipeline that selects video frames and consolidates point clouds into a 3D model. |
| [EventUs](https://github.com/GalHillel/EventUs) | A collaborative Android app with a Java client and a NestJS/MongoDB backend. |
| OurGlass | A shared-finance app built with Next.js and PostgreSQL. Source and household data are private. |

</details>

## Packet Arcade

![Animated reliable UDP example: the sender transmits a packet, retries after a timeout, and receives an acknowledgement.](assets/packet-arcade.svg)

<details>
<summary><strong>Mini challenge: The sender times out. Was the data packet lost?</strong></summary>

**Not necessarily.** The data packet might have arrived and the acknowledgement might have been lost or delayed. The sender retransmits; the receiver uses sequence tracking to recognize duplicates.

This animation illustrates one retry path from my Python networking lab. It isn’t live traffic or a benchmark.

[Read the RUDP design](https://github.com/GalHillel/Network-Protocol-Simulator/blob/main/docs/rudp-design.md) · [Browse the simulator](https://github.com/GalHillel/Network-Protocol-Simulator)

</details>

## Workbench

![Workbench: Python, Java and TypeScript; Linux, Docker and Git; PostgreSQL, pytest and Vitest.](assets/workbench.svg)

<details>
<summary><strong>Expand the stack and training</strong></summary>

- **Backend and data:** Python, Java, TypeScript/JavaScript, Node.js, REST APIs, SQL, PostgreSQL, MySQL, MongoDB.
- **Web:** React, Next.js, Supabase, Tailwind CSS.
- **Systems:** C and C++ foundations, Linux, Bash, sockets, multithreading.
- **Delivery and tests:** Git, Docker, pytest, Vitest. Technion labs covered Jenkins, Kubernetes, Terraform, Ansible, and NGINX.

</details>

[Connect on LinkedIn](https://www.linkedin.com/in/galhillel1/) · [Browse repositories](https://github.com/GalHillel?tab=repositories)
