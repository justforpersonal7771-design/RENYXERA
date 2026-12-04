# Computer Networks: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/computer-networks/01-REVIEW-MERGE-AND-PLAN.md`, 25 chapters), the Unacademy Networks outline (193 pp, headings and the analysis in `REFERENCE-MATERIAL-ANALYSIS.md`; page bodies not read), PYQ Volume 3 (195 questions, tagged in `computer-networks-pyq-index.md`), our chapters as built.

**Not used yet:** a Networks textbook pass (no OCR text). Items needing textbook depth are marked "textbook pass pending".

## 1. Where we stand
- 25 chapters in the older block format, 0 step-by-step frame sequences, about two figures per chapter. The spec asks for timelines, tables filled row by row and worked arithmetic (spec section 3).
- Verified gaps from the reference analysis: **Manchester and differential Manchester line coding, leaky bucket, token bucket** have 0 hits; byte stuffing is thin. Go-Back-N, selective repeat, Aloha, CSMA, NAT, CIDR and TCP congestion are covered but only as text.

## 2. What the Unacademy notes do, and what to take
- Six parts: basics (p1), physical layer (p22), data link (p36 to 84, the longest), network layer (p85 to 149), transport (p150 to 179), application (p180).
- Strong items to match: why twisted pair twists, service against protocol, a six-page OSI against TCP/IP comparison, four delays, stop-and-wait efficiency, "why N + 1 sequence numbers" for Go-Back-N, selective repeat window rule, Aloha throughput, CSMA variants, the NAT private-range table, subnetting by CIDR, fragmentation with MTU arithmetic, slow start and threshold worked per RTT.
- **Thin in the notes (we must supply):** every timeline as frames, the distance-vector table per round, CRC long division, Hamming parity placement, a carve-up of a /24 into subnets drawn as a bar.

## 3. Volume 3 topics mapped to v3 chapters (195 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Layers, devices, switching and delays | 15 |
| 2 Data link: errors and flow control | 36 |
| 3 Medium access and LANs | 25 |
| 4 IP addressing, subnetting and the IP packet | 38 |
| 5 Routing | 24 |
| 6 Transport: TCP, UDP, congestion | 36 |
| 7 Application layer and protocols | 21 |

Heaviest: IP addressing and subnetting (38), transport and congestion (36) and the data link (36). The tags are by volume topic name (rule-based); they are reviewed when each chapter's exercise is written.

## 4. The v3 chapter list (seven chapters, regrouped from the 25)
Per T15 write plain words first, then the trace.

### 1 Layers, devices, switching and delays
Layering with the service-against-protocol difference, OSI against TCP/IP (one table), devices by layer (hub, bridge, switch, router) with what each learns, circuit, packet and message switching, **the four delays** with transmission, propagation, queueing and processing, throughput and bandwidth-delay product. New: **line coding** (NRZ, Manchester, differential Manchester, as drawn waveforms), media and why twisted pair twists. Frames needed: a packet crossing three links with delay stacked per hop (4 frames), a Manchester waveform built bit by bit.

### 2 Data link: errors and flow control
Framing and **byte and bit stuffing** (frame per stuffed bit), parity, checksum, **CRC as long division one XOR step per frame**, Hamming code (placing parity bits, finding the error position), then flow control: **stop-and-wait, Go-Back-N and selective repeat as sender and receiver timelines** (one frame sequence each), efficiency formulas, window size and sequence-number rules (N+1 and 2N), piggybacking. Frames needed: CRC division (6 steps), Hamming (4 frames), three timelines (about 6 frames each). This chapter has 36 PYQs and the most calculation.

### 3 Medium access and LANs
Aloha and slotted Aloha throughput, CSMA, CSMA/CD with the minimum frame length rule (2 x propagation), binary exponential backoff drawn as a slot ladder, token ring, Ethernet frame, switches against hubs, VLAN and spanning tree at the depth GATE asks, Wi-Fi CSMA/CA in brief. Frame needed: collision and backoff timeline.

### 4 IP addressing, subnetting and the IP packet
Classful and CIDR, **subnet carve-up drawn as a bar split frame by frame**, VLSM, supernetting and longest-prefix match, NAT with the private-range table, the IPv4 header fields and checksum, **fragmentation with MTU arithmetic as a frame per fragment**, ICMP, ARP, DHCP, IPv6 in brief. Frames: a /24 into four subnets, a datagram into fragments, a longest-prefix lookup.

### 5 Routing
Distance vector with **the table redrawn each round**, count to infinity and its fixes, link state with **Dijkstra frames**, comparison table, hierarchical routing, BGP and OSPF at syllabus depth, network flow link (also in Algorithms). Frames: distance-vector rounds on a 4-node graph, a Dijkstra run.

### 6 Transport: TCP, UDP, congestion
Ports and sockets, UDP, TCP header, three-way handshake and teardown as a ladder diagram, sequence and ack arithmetic, retransmission and RTT, **congestion window per RTT** (slow start, threshold, AIMD, fast retransmit and recovery) as a table row per RTT plus a graph, flow control window, **leaky bucket and token bucket** as a queue and a bucket drawn frame by frame (new). Frames: cwnd per RTT, token bucket fill.

### 7 Application layer and protocols
DNS (recursive against iterative, record types), HTTP (persistent, pipelining, methods, status codes, cookies), SMTP, POP3 and IMAP, FTP, TELNET and SSH, and one page on network security (symmetric, public-key, firewall, IPsec, TLS). Frames: a DNS resolution as a message ladder.

## 5. Build order
1. Chapter 2 (36 PYQs, the biggest gap, three timelines and CRC). 2. Chapter 4 (38 PYQs, subnet and fragment frames). 3. Chapter 6 (36 PYQs, congestion and token bucket). 4. Chapters 5, 3, 1, 7. Frame sequences needed: about 28.

## 6. Open items
- Textbook pass pending; Unacademy bodies not read.
- Review the first-pass chapter tags of the 195 Volume PYQs; tag our own bank questions the same way.
- Every numeric example (CRC remainder, Hamming position, subnet counts, cwnd per RTT) must be verified by a script run before it is written.
