![Gal Hillel • Signal / Systems • Backend, Developer Tools, DevOps](assets/signal-hero.svg)

[![Open the interactive Signal / Systems dashboard: projects, GitHub stats, arcade, and career timeline.](assets/signal-control-panel.svg)](https://galhillel.github.io/GalHillel/)

<p align="center"><strong><a href="https://galhillel.github.io/GalHillel/#projects">Project explorer</a> &nbsp; · &nbsp; <a href="https://galhillel.github.io/GalHillel/#github">GitHub stats</a> &nbsp; · &nbsp; <a href="https://galhillel.github.io/GalHillel/#arcade">Play arcade</a> &nbsp; · &nbsp; <a href="https://galhillel.github.io/GalHillel/#about">Experience &amp; education</a></strong></p>

Backend, developer tools, and DevOps. B.Sc. in Computer Science &amp; Mathematics from Ariel University, with DevOps training at the Technion. [LinkedIn](https://www.linkedin.com/in/galhillel1/)

## Featured builds

<p align="center">
  <a href="https://github.com/GalHillel/Deep#architecture-30-second-version"><img src="assets/signal-project-deep.svg" width="244" alt="Deep: open the engineering notes"></a>
  <a href="https://github.com/GalHillel/synaptome/blob/main/docs/ACCEPTANCE_MATRIX.md"><img src="assets/signal-project-synaptome.svg" width="244" alt="Synaptome: open the engineering notes"></a>
  <a href="https://github.com/GalHillel/teach-me-this-file/blob/main/DECISIONS.md"><img src="assets/signal-project-tutor.svg" width="244" alt="Teach Me This File: open the engineering notes"></a>
</p>

## Profile signal

[![As of December 14, 2026: 607 contributions across 56 active days, 104 on the busiest day, and six featured repositories.](assets/signal-dashboard.svg)](https://github.com/GalHillel#contribution-activity)

<sub>Snapshot of my GitHub contribution calendar, captured December 14, 2026. <a href="https://github.com/GalHillel#contribution-activity">View current activity</a></sub>

## Toolbox

![Engineering toolbox: Python, Java, TypeScript, React, PostgreSQL, Linux, Docker and Git.](assets/signal-toolbox.svg)

<details>
<summary><strong>About me and the rest of my stack</strong></summary>

I build backend systems, developer tools, and web products. I’m a Computer Science &amp; Mathematics graduate from Ariel University. At Ness Technologies I worked as an SAP systems implementor and built an internal web app for my team’s rollout tracking.

I completed DevOps training at the Technion, including hands-on work with Linux, Bash, Git, Jenkins, Docker, Kubernetes, Terraform, Ansible, and NGINX. In my projects I also use Node.js, Next.js, SQL, Supabase, pytest, and Vitest.

**Open to junior software engineering, DevOps, and selected freelance projects.**

</details>

## Engineering notes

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

[Explore the repositories](https://github.com/GalHillel?tab=repositories) · [Connect on LinkedIn](https://www.linkedin.com/in/galhillel1/)
