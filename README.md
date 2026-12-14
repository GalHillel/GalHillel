![Gal Hillel • Signal / Systems • Backend, Developer Tools, DevOps](assets/signal-hero.svg)

<p align="center"><strong><a href="#01--projects">01 Projects</a> &nbsp; · &nbsp; <a href="#02--github-telemetry">02 GitHub stats</a> &nbsp; · &nbsp; <a href="#03--profile-and-experience">03 Experience</a> &nbsp; · &nbsp; <a href="#04--arcade">04 Arcade</a></strong></p>

**Gal Hillel** · B.Sc. Computer Science &amp; Mathematics · Backend, developer tools &amp; DevOps  
I build Python systems, TypeScript products, and tools that make software easier to run and debug. Based in Petah Tikva, Israel. [LinkedIn](https://www.linkedin.com/in/galhillel1/)

## 01 · Projects

<p align="center">
  <a href="https://github.com/GalHillel/Deep#architecture-30-second-version"><img src="assets/signal-project-deep.svg" width="244" alt="Deep: open the engineering notes"></a>
  <a href="https://github.com/GalHillel/synaptome/blob/main/docs/ACCEPTANCE_MATRIX.md"><img src="assets/signal-project-synaptome.svg" width="244" alt="Synaptome: open the engineering notes"></a>
  <a href="https://github.com/GalHillel/teach-me-this-file/blob/main/DECISIONS.md"><img src="assets/signal-project-tutor.svg" width="244" alt="Teach Me This File: open the engineering notes"></a>
</p>

| Project | What I built | Explore |
| :-- | :-- | :-- |
| **Deep** | Python version control: object storage, packfiles, and write-ahead recovery. | [Architecture](https://github.com/GalHillel/Deep#architecture-30-second-version) |
| **Synaptome** | A local-first registry that separates discovery, approval, installation, and activation for coding-tool capabilities. | [Acceptance matrix](https://github.com/GalHillel/synaptome/blob/main/docs/ACCEPTANCE_MATRIX.md) |
| **Teach Me This File** | A document-to-lesson app with retrieval, streaming, and application-controlled progression. | [Design decisions](https://github.com/GalHillel/teach-me-this-file/blob/main/DECISIONS.md) |
| **Network Protocol Simulator** | A Python lab for DNS, DHCP, HTTP, and a reliable UDP protocol with retries and acknowledgements. | [Reliable UDP design](https://github.com/GalHillel/Network-Protocol-Simulator/blob/main/docs/rudp-design.md) |
| **Photogrammetry capstone** | A Python/OpenCV workflow that extracts video frames and builds a consolidated 3D point cloud. | [Repository](https://github.com/GalHillel/Final-Project-PhotoGrammetry) |
| **NGINX deployment lab** | A scripted Linux setup with HTTPS and a self-signed certificate, built during Technion training. | [Repository](https://github.com/GalHillel/DevOps-Deploy-Task) |

<details>
<summary><strong>More builds: real-world web, finance and mobile</strong></summary>

- **[Shuk BaShehuna](https://www.shukbashehuna.co.il/):** A neighborhood store’s storefront with admin tools for inventory and order fulfillment.
- **OurGlass:** A shared-finance app with Next.js, PostgreSQL, and real-time features. The source and household data are private.
- **[EventUs](https://github.com/GalHillel/EventUs):** A collaborative Android app with a Java client, NestJS API, and MongoDB.

</details>

## 02 · GitHub telemetry

[![Contribution map: 607 contributions, 56 active days, peak day of 104, six featured repos. Snapshot on 14 December 2026.](assets/signal-dashboard.svg)](https://github.com/GalHillel#contribution-activity)

![Public GitHub snapshot: 25 public repositories, 22 non-fork, one star, one fork of a non-fork repo, two open issues or pull requests, zero followers.](assets/signal-public-repos.svg)

![Language bytes across 22 public non-fork repositories: Python 41.1%, TypeScript 34.2%, JavaScript 16.9%, Java 4.3%, other 3.5% by rounded remainder.](assets/signal-language-mix.svg)

<details>
<summary><strong>Expand all 15 measured languages and account figures</strong></summary>

| Language | Share | Language | Share |
| :-- | --: | :-- | --: |
| Python | 41.1% | HCL | 0.4% |
| TypeScript | 34.2% | Shell | 0.3% |
| JavaScript | 16.9% | PLpgSQL | 0.2% |
| Java | 4.3% | Jupyter Notebook | 0.1% |
| HTML | 0.9% | Dockerfile | 0.1% |
| CSS | 0.7% | Makefile | <0.05% |
| C | 0.5% | Batchfile | <0.05% |
| PowerShell | 0.4% | | |

**25** public repositories (**22** non-fork, **3** forked, **0** archived) · **0** public gists · **0** followers, **1** following · across non-fork repos: **1** star, **1** fork, **2** open issues or pull requests.

**Source and scope:** GitHub’s public contribution calendar and REST API, captured December 14, 2026. Language shares are rounded byte counts across public non-fork repositories, not a measure of proficiency. [Current GitHub activity](https://github.com/GalHillel#contribution-activity) · [Refreshable stats and repository explorer](https://galhillel.github.io/GalHillel/#github)

</details>

## 03 · Profile and experience

![Workbench: Python, Java, TypeScript, React, PostgreSQL, Linux, Docker and Git.](assets/signal-toolbox.svg)

| Timeline | What I did |
| :-- | :-- |
| **Ness Technologies** · Dec 2025 – Oct 2026 | SAP Systems Implementor. Worked on S/4HANA workflows and built an internal web app to centralize rollout tracking. |
| **Technion** · DevOps Professional Certification | Linux, Bash, Git, Jenkins CI/CD, Docker, Kubernetes, Terraform, Ansible, and NGINX labs. |
| **Ariel University** · B.Sc. Computer Science &amp; Mathematics | Algorithms, operating systems, networks and databases. Built a photogrammetry pipeline using Python and OpenCV. |

<details>
<summary><strong>Expand the full engineering workbench</strong></summary>

**Languages:** Python, Java, TypeScript, JavaScript, SQL and Bash; foundations in C and C++.  
**Backend &amp; web:** Node.js, REST, React, Next.js, PostgreSQL, MySQL, MongoDB, Supabase.  
**Systems &amp; delivery:** Linux, networking, Git, Docker, pytest, Vitest; hands-on coursework in Jenkins, Kubernetes, Terraform, Ansible and NGINX.

</details>

**Open to junior software engineering, DevOps and selected freelance projects.** [Connect on LinkedIn](https://www.linkedin.com/in/galhillel1/)

## 04 · Arcade

![Packet Arcade: animated reliable UDP example. A packet is lost, the sender retries, and an acknowledgement returns.](assets/packet-arcade.svg)

**Play here: Packet Relay / Lost ACK.** The receiver processed DATA #7, but its ACK never got back. Pick your move and reveal the outcome.

<details>
<summary>01 / Send the next packet with sequence #8</summary>

**Mission failed.** Stop-and-wait cannot advance until #7 is confirmed. In this model, a later acknowledgement must not be mistaken for confirmation of #7.

</details>

<details>
<summary>02 / Resend DATA #7 with the same sequence number</summary>

**ACK recovered.** The receiver recognizes the duplicate, does not apply the payload again, and sends ACK #7. Next decision:

<details>
<summary>Final move / Start DATA #8 after ACK #7 arrives</summary>

**Mission complete.** The sender advances one step and waits for ACK #8. [Read the networking lab’s RUDP design](https://github.com/GalHillel/Network-Protocol-Simulator/blob/main/docs/rudp-design.md).

</details>
<details>
<summary>Final move / Treat ACK #7 as confirmation of DATA #8 too</summary>

**Wrong sequence.** ACK #7 confirms #7 only. Reopen the other final move to finish the game.

</details>
</details>

<details>
<summary>03 / Give up immediately without waiting for the timeout</summary>

**Consider the trade-off.** A retry budget is useful, but a first lost ACK can be recovered by retransmitting after the timeout.

</details>

[Optional: keyboard and touch arcade on GitHub Pages](https://galhillel.github.io/GalHillel/#arcade) · [GitHub repositories](https://github.com/GalHillel?tab=repositories)
