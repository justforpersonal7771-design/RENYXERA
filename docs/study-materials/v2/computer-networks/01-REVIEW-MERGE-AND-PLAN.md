# Computer Networks: review merge and plan v1

Merged: ChatGPT (`reviews-received/chatgpt-review-computer-networks.md`) and Gemini (`reviews-received/gemini.txt`).

## 1. How good were they
Both are strong, with different strengths. ChatGPT checked the **2027 syllabus** and warns that our syllabus text (written from memory) may be out of date, and it separates "required now" from "legacy". Gemini maps every missing topic to the PYQs that test it and notices that Computer Networks is arithmetic-heavy and easy-to-medium (only 4 of 76 questions are Hard; 16 of 18 data-link questions are 2-mark).

## 2. The one disagreement that matters: what is in the 2027 syllabus
ChatGPT says the 2027 CN lines are shorter: layering, **switching and performance metrics** (new), data link / MAC / Ethernet, routing, IPv4 / CIDR / fragmentation / NAT, TCP (flow and congestion control, sockets), and application layer **DNS and HTTP** only. It treats ARP, DHCP, ICMP, UDP, SMTP, FTP, e-mail, bridging, flooding, IPv6 and security as legacy. A web search found the official PDF (`gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf`) and secondary sites that agree the section was revised and shortened, but they disagree on details, and I could not read the PDF text itself. **Status: VERIFIED (24 Nov) from the official PDF, saved in `../OFFICIAL-SYLLABUS-2027.md`.** ChatGPT was right: the 2027 lines are exactly layering; switching (circuit, packet, virtual circuit) and performance metrics; data link: error detection, MAC, Ethernet; distance vector and link state routing; IPv4 fragmentation, CIDR, NAT; TCP flow and congestion control, socket API; DNS and HTTP. ARP, DHCP, ICMP, UDP, SMTP, FTP, e-mail, flooding, IPv6 and bridging are **not** named, so they are [LEGACY-ASKED] (kept, lower priority); framing is not named (only error detection).

**Decision (critical, to avoid losing concepts either way):** nothing is deleted. Every topic is kept and carries a **syllabus-status tag**: [2027-CORE] (named in the 2027 lines), [LEGACY-ASKED] (not in the 2027 lines as far as the reviewers can tell, but asked in our 2017–2026 papers, so it stays as a [SHOULD] lesson or a short section), or [BEYOND] (kept as a one-page note). When the official lines are confirmed, only the tags change, not the content. Do not add large new areas (BGP, TLS, QUIC, wireless routing) without a syllabus reason.

## 3. Data findings about our question bank
- **Security questions sit in the wrong subject.** 2019_FN_Q46 (RSA), 2017_FN_Q47 (RSA) and 2017_FN_Q28 (digital signature and birthday attack) are cryptography, filed under Application Layer. They are not Computer Networks content. Keep them as an optional cryptography note and retag.
- **Retagging by concept, not bucket:** 2025_AN_Q16 (ARP and TCP piggybacking) is filed under "OSI & TCP/IP layers"; several "IP addressing" items are ARP/DHCP/ICMP.
- **Nine figure-dependent questions** cannot be re-solved from text alone: 2025_FN_Q40, 2025_FN_Q57, 2024_FN_Q58, 2023_FN_Q65, 2022_FN_Q22, 2022_FN_Q55, 2022_FN_Q57, 2021_FN_Q46, 2021_AN_Q53. Their figures are in our images folder and must be checked when writing each lesson.
- **No transcription error was reported** for the 76 questions by either reviewer (unlike TOC and OS). Both did note that difficulty labels have no rubric and that the bank is not proven complete.
- Bank arithmetic is correct: 76 questions, 118 marks, 7.9% of all marks.

## 4. The plan (chapters, lessons, tags)
Bank evidence is coarse. The weights below combine syllabus breadth with it, and are study priorities, not forecasts.

**0 · Before networking** [MUST, Foundation] ~5 h. Units (bit vs byte, 10³ vs 2¹⁰), bandwidth vs speed, transmission, propagation, processing and queuing delay, throughput, utilisation, bandwidth–delay product, pipelining timing. The reviewers call this the number-one beginner failure point.

**1 · Layering, switching and performance** [2027-CORE, Foundation/High] ~8 h. 1.1 why layers; service, interface, protocol, encapsulation, PDU names; 1.2 OSI vs TCP/IP; 1.3 circuit, packet and virtual-circuit switching; **performance metrics** and multi-hop store-and-forward timing; 1.4 hop-by-hop MAC vs end-to-end IP (what changes at each hop).

**2 · Data link, error detection, MAC and Ethernet** [2027-CORE, Very High: 18 q / 34 marks] ~16 h. 2.1 framing and bit stuffing; 2.2 parity, checksum, **CRC from first principles** (XOR division); Hamming distance and Hamming codes; 2.3 **stop-and-wait and sliding window (link ARQ, utilisation, window size, sequence bits)**, kept here (Gemini: they were wrongly in the transport chapter); 2.4 MAC: pure and slotted ALOHA, CSMA, CSMA/CD and the minimum frame size; 2.5 Ethernet frames, MAC addresses, bridges and learning switches [LEGACY-ASKED], switch port counting.

**3 · IPv4, CIDR, fragmentation, NAT and routing** [2027-CORE, Very High: 29 q / 44 marks with routing] ~18 h. 3.1 IPv4 header fields and protocol numbers; 3.2 **CIDR, subnet masks, VLSM, alignment, route aggregation, subnet counting**; 3.3 **longest-prefix match**; 3.4 **fragmentation across several MTUs** (offset in 8-byte units, MF, header size); 3.5 NAT (which fields change); 3.6 ARP, DHCP, ICMP [LEGACY-ASKED]; 3.7 **distance-vector** (update, count to infinity, convergence), 3.8 **link-state** (Dijkstra trace), flooding [LEGACY-ASKED]; 3.9 IPv6 overview [LEGACY-ASKED/BEYOND]; hierarchical routing RIP/OSPF facts.

**4 · Transport: TCP, flow and congestion control, sockets** [2027-CORE, High: 15 q / 22 marks] ~13 h. 4.1 ports, sockets and the socket API (including connected UDP sockets); 4.2 UDP [LEGACY-ASKED]; 4.3 TCP segment, three-way handshake (flags, sequence and acknowledgement numbers), connection close, state diagram, RST after reboot; 4.4 flow control (receiver window); 4.5 **congestion control** (slow start, congestion avoidance, timeout vs three duplicate ACKs, round-by-round tables); 4.6 sequence-number wrap-around and the maximum segment lifetime; leaky and token bucket shaping [SHOULD].

**5 · DNS and HTTP** [2027-CORE, Medium–High] ~7 h. 5.1 DNS hierarchy, iterative vs recursive, caching, counting query pairs; 5.2 HTTP non-persistent vs persistent, pipelining and parallel connections (RTT formulas); 5.3 SMTP, POP3, IMAP, MIME, FTP, e-mail [LEGACY-ASKED]; 5.4 a short cryptography note (RSA, signatures, birthday attack) [BEYOND, outside CN].

**6 · Previous-year practice** [MUST] ~6 h. Every PYQ by pattern, MCQ / MSQ / NAT, with a unit drill.

## 5. Pilot lessons (ChatGPT's suggestion, adopted)
Test with real weak readers first: why layers; delay, throughput and utilisation; CRC from the beginning; CIDR and subnetting; IPv4 fragmentation; TCP congestion control. A lesson passes only if a weak reader can solve a new question of the same pattern afterwards.

## 6. Next steps
1. ~~Confirm the 2027 lines~~ **Done** (verified from the official PDF).
2. Tag the 76 PYQs one-per-chapter and by concept; retag the three security questions.
3. Check the nine figure questions against their images.
4. Build subnetting, fragmentation, CRC and congestion-window labs on the figure engine.


## 7. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`cn-layers`, `cn-dll`, `cn-ip`, `cn-tcp`, `cn-app`, `cn-deep-a`, `cn-deep-b`, `cn-pyq-a` to `c`) was searched with about 90 loose patterns, the official 2027 line in `OFFICIAL-SYLLABUS-2027.md` was compared with each chapter, and the 76 CN PYQs were listed.

### 7.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| ChatGPT: our syllabus is the 2026 one | Settled in section 2 and in the official file: the 2027 CN line is the shorter one. Nothing deleted; legacy topics carry tags. |
| Gemini: "Security is not in the syllabus, is it in GATE 2027?" | Answered: not in the 2027 line. The three RSA and signature questions are retagged to a cryptography note [BEYOND]. |
| Gemini: put link ARQ and sliding window in the data link chapter | Adopted in section 4 (kept in chapter 2). Under the 2027 line, ChatGPT calls it [SHOULD] support; keep the lesson, tag it [LEGACY-ASKED] for syllabus status but [CORE] for the bank because 16 of the 18 data link questions are 2-mark and many are ARQ. |
| ChatGPT: UDP, ARP, DHCP, ICMP, IPv6, SMTP, FTP are not 2027 | Agreed, but they are asked in 2017 to 2026 papers (2025_AN_Q16, 2025_AN_Q23, 2018_FN_Q23, 2017_AN_Q18, 2019_FN_Q62). They stay as [LEGACY-ASKED] sections. The book already has 32 ARP, 35 DHCP, 31 ICMP, 31 IPv6, 46 mail-protocol hits: no cuts. |
| ChatGPT: 2026_AN_Q21 (64 s) depends on a pipelining model | Valid: state the model in the lesson (bottleneck throughput against whole-message store-and-forward). No key change. |
| ChatGPT: stop-and-wait utilisation formulations differ (2017_FN_Q56, 2025_AN_Q36) | Valid: the lesson must say which times are in the cycle (ACK transmission, processing). |
| ChatGPT: TCP version assumptions (Tahoe, Reno) | Valid: 16 hits for Reno and Tahoe exist; add a "model used" line to each cwnd trace question. |
| ChatGPT: 2025_AN_Q23 names UDP | Fine: the tested part is fragmentation. |
| ChatGPT: question difficulty and completeness have no rubric | Known; bank facts only. |
| Gemini: 9 PYQs have missing images | Stale; checked in section 3 (figures are in the images folder). |

### 7.2 Coverage confirmed (hits across `cn*.ts`)
CRC 30, Hamming 29, checksum 41, ARQ protocols 31, sequence-number wrap 28, ALOHA 20, CSMA 26, backoff 19, spanning tree 15, collision and broadcast domains 15, fragmentation 67, aggregation 19, longest prefix 13, NAT 181, distance vector 13, count-to-infinity 12, link state 35, slow start 18, ssthresh 30, fast retransmit and Reno 16, rwnd 36, Karn and Nagle 14, DNS 59, HTTP 58, persistent and pipelined 50, cookies and status codes 15, SMTP and mail 46, FTP 23, BDP 19, store-and-forward 11, pipelining 35, throughput 45, utilisation 25, Dijkstra 19. All present.

### 7.3 Verified gaps
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | **Virtual-circuit switching** as a taught idea | 2 hits, both only in a syllabus tag line (`cn-layers.ts:141`) | **2027-CORE** | Add a lesson section: setup phase, VC identifier swapped at each switch, forwarding table, teardown; compare timing with circuit and datagram. This is a named 2027 bullet with no teaching text. |
| 2 | Circuit switching delay formula (setup + transmission + propagation) | 5 hits | 2027-CORE | One worked example comparing circuit, datagram and VC totals for the same file |
| 3 | PDU names (segment, packet, frame, bits) as one table | 2 hits | 2027-CORE | Add the encapsulation table; ties to hop-by-hop MAC against end-to-end IP (13 hits exist) |
| 4 | Socket API at call level: `connect`, `close`, half-close | 0 hits for connect() and close(); bind and accept 11 | 2027-CORE | Add a call-sequence figure for TCP and for connected UDP (2017_AN_Q18); state which side blocks where |
| 5 | TCP simultaneous close and FIN-WAIT-2 | 1 and 2 hits; 2026_FN_Q18, 2017_FN_Q12 | GATE+ | Add the two-column simultaneous-close timeline to the state-diagram lesson |
| 6 | Bit and byte unit trap as a named drill | covered in chapter 0, but "10^3 against 2^10" appears in few worked solutions | SHOULD | Add a one-line units banner to every delay solution |
| 7 | VLSM as a named method | 3 hits | SHOULD | One example that carves unequal subnets from a block |
| 8 | Token and leaky bucket, jitter, QoS | 0 and 2 hits | BEYOND | One-paragraph note only; not in 2027 and no PYQ |
| 9 | VLAN, BGP, MPLS | 3, 8, 0 hits | BEYOND | Keep as is |
| 10 | Count-to-infinity probability (2022_FN_Q57) | covered (12 hits) | none | Satisfied |

### 7.4 PYQ coverage
All 76 CN PYQs map to lessons. The security trio (2019_FN_Q46, 2017_FN_Q47, 2017_FN_Q28) is [BEYOND]. 2025_AN_Q16 (ARP and piggybacking) and 2018_FN_Q23 (field sizes) are retag-by-concept examples. No key changes were found.

### 7.5 Rejected
Wireless routing, TLS, QUIC and cloud networking stay out. ChatGPT's request to remove ARP, DHCP and email entirely is declined: they were asked in our own papers.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Layers, encapsulation and devices  (`cs.cn.layers.stack`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 1. Switching and delays  (`cs.cn.layers.delay`)
- Figures 2 (frame sequences 0) · worked examples 5 · check questions 5
  (older block-style topic: no section list)

### 2. Network performance: delay, throughput and the bandwidth-delay product  (`cs.cn.layers.perf`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 3. Framing and error detection  (`cs.cn.dll.errors`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 4. Flow control: stop-and-wait and sliding windows  (`cs.cn.dll.window`)
- Figures 2 (frame sequences 0) · worked examples 11 · check questions 5
  (older block-style topic: no section list)

### 5. Medium access: ALOHA, CSMA/CD and Ethernet  (`cs.cn.dll.mac`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 6. Hamming code: construction and single-error correction  (`cs.cn.dll.hamming`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 7. Ethernet frames, learning switches and spanning tree  (`cs.cn.dll.bridge`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 8. Wireless LANs and CSMA/CA  (`cs.cn.dll.wifi`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 9. IPv4 addressing, subnetting and CIDR  (`cs.cn.ip.subnet`)
- Figures 2 (frame sequences 0) · worked examples 16 · check questions 5
  (older block-style topic: no section list)

### 10. The IPv4 header and fragmentation  (`cs.cn.ip.frag`)
- Figures 2 (frame sequences 0) · worked examples 13 · check questions 5
  (older block-style topic: no section list)

### 11. Routing: distance vector and link state  (`cs.cn.ip.routing`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 5
  (older block-style topic: no section list)

### 12. ARP, DHCP, ICMP and NAT  (`cs.cn.ip.support`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 13. IPv6 essentials  (`cs.cn.ip.v6`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 14. Classful addressing and supernetting  (`cs.cn.ip.classful`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 15. UDP, TCP segments and connections  (`cs.cn.tcp.basics`)
- Figures 2 (frame sequences 0) · worked examples 13 · check questions 5
  (older block-style topic: no section list)

### 16. TCP congestion control  (`cs.cn.tcp.congestion`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 17. Receive window and flow control  (`cs.cn.tcp.flow`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 18. TCP timers and RTO estimation (Jacobson, Karn)  (`cs.cn.tcp.rto`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 19. UDP and the Internet checksum  (`cs.cn.tcp.udp`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 20. DNS and HTTP  (`cs.cn.app.web`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 21. Email, FTP, DHCP and well-known ports  (`cs.cn.app.protocols`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 5
  (older block-style topic: no section list)

### 22. DNS records and resolution in depth  (`cs.cn.app.dns`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 23. Email: SMTP, MIME, POP3 and IMAP  (`cs.cn.app.email`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 24. HTTP versions, cookies and caching  (`cs.cn.app.http`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

**Totals: 25 chapters, 50 figures, 151 worked examples.**
