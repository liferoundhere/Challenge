# Forescout and Catalyst 9000 investigation record

17 December 2026 · Internal engineering handoff

## Working judgment

Investigate the Forescout Switch plugin first for ARP removal. A direct switch write, a loss of usable forwarding state and an outage are three separate findings. Establish each with its own evidence. The current case supports the first as a strong lead. The strongest downstream candidates are ECMP impairment and access point disconnections. The evidence does not establish one cause across all five symptoms.

**What the customer supplied.** Support identifies the server address as Forescout, confirms read/write access and attributes next-hop and ARP deletion activity to that address. The customer reportedly enabled enforcement after a monitoring period. No raw commands, captures, device builds, policy exports, topology or exact time sequence were available for this review. No one on this investigation accessed the production network.

**First request to support.** Ask for the original record that implicated the source IP. Preserve an unmodified copy and the device clock offset. Was the record an accepted SNMP SET, a CLI command, a management session, an ARP packet or a before-and-after comparison? Which table lost the entry? Ask for the actual switch, VRF, prefix, next-hop IP, MAC, interface, neighboring device and wall-clock time. Establish whether the address belongs to a single appliance or a shared translation or relay.

## Review and disagreement

Codex, Claude, Gemini through Antigravity and Kimi contributed independent investigations and challenges. The agreement is qualitative. Scores are the lead investigator’s synthesis. They do not represent percentages or a unanimous numerical vote.

| Question debated | Objection | Resolution |
|---|---|---|
| Is deletion a routine consequence of a host move? | An endpoint can disappear naturally after changing subnets. A reviewer assumed RADIUS change of authorization. | [Forescout documents explicit ARP writes](#ref1) even outside VLAN actions. Determine the actual method from the records. A disappearing endpoint alone cannot explain deletion of a live infrastructure neighbor. |
| Is the ARP writer known? | Reviewers split between 3 and 4 because they had no capture. | Use 4/5 for reported attribution given support’s specific finding and a matching vendor capability. Lower to 2/5 if the record shows only management traffic. Reserve 5/5 for a confirmed transaction with a matching state change. |
| Can a transient deletion explain a long outage? | An isolated refresh can recover before applications time out. | Measure the actual interval. Look for repeated invalidation, unanswered ARP, rejected replies or stale hardware state. No fixed recovery time or affected flow percentage is assumed. |
| Could one switch action affect everything? | A shared uplink or supervisor fault could precede enforcement and trigger rediscovery. | Review the first observable event on synchronized clocks. A direct access port action deserves its own investigation. One transient ARP clear as the sole explanation scores 1/5. |
| Should the team shut down enforcement? | Fleetwide changes can release quarantined devices and obscure causality. | Use a narrowly scoped permission test. Preserve current restrictions and have security verify containment before, during and after. |

## Evidence plan by symptom

Scores run from 1 (little support) through 2 (indirect), 3 (plausible), 4 (strong lead) and 5 (verified locally). They assess Forescout contribution, including mechanisms independent of ARP. Reassess each symptom separately.

### ARP writer · 4/5

In the affected switch configuration, inspect Permissions, ARP Permissions, the redundant-address write setting and the ARP read/write method. Compare the effective values with the configuration before the incident. Read access and a working write permission are different facts. With automatic Cisco ARP access, CLI takes precedence if enabled. A separate automatic port action can use SNMP. Check both records. Review [configuration parameters](#ref1) and [release notes](#ref5).

A query finding multiple IPs for one MAC can trigger maintenance. VLAN assignment or provisioning, MAC-based endpoint ACLs, switch blocking and endpoint deletion can also trigger it. Capture the complete set of IPs attached to the suspect MAC in each VRF and VLAN. Ask Forescout which addresses it considered stale, how broadly it cleared them and which policy initiated the work. A shared MAC can be legitimate. ECMP does not imply shared MACs.

For virtual gateways, verify the actual ignore settings. The documented HSRP pattern for 0000.0c07.acXX does not cover 0000.0c9f.f000 through 0000.0c9f.ffff. Confirm HSRP use and version before changing filters. Have the vendor demonstrate that the relevant exclusion applies to cleanup. See [global options](#ref2) and [HSRP](#ref15).

### ECMP loss · 3/5, direct route edit · 1/5

Record the route's path count and protocols, CEF next hops, ARP state and hardware rewrite at the same instant. A stable prefix with an unresolved neighbor and packet loss for a matching flow supports a forwarding explanation. Check the return path too. If the route disappears first, compare routing adjacency, link, tracking and BFD events. If a reply reaches the port but state stays incomplete, examine inspection, control-plane drops and hardware programming with TAC. Maintain security inspection while correcting confirmed binding or VLAN faults. See [Catalyst hardware](#ref6), [CEF](#ref7) and [ARP inspection](#ref16).

### AP flaps · 3/5

Separate AP reboot, CAPWAP rejoin and wireless client disconnect. Compare AP system and association uptime, switch power history, controller disconnect reason and which other APs share the switch or routed path. Repeated short system uptime warrants a power, crash and port review. A stable AP with a fresh association warrants paired captures and a controller timeline. An eligible access port may bounce. The standard assignment action excludes recognized trunk endpoints. Verify the actual port mode and action. If only clients disconnect, inspect WLAN Role and forced reauthentication. Restrict access policy scope and verify the correct AP management VLAN. See [switch policies](#ref3), [AP diagnosis](#ref8) and [wireless actions](#ref17).

### Supervisor 1 connectivity · 2/5

Record chassis, product ID, slot, active role, supervisor uplinks, line cards and release. Compare out-of-band reachability, in-band management and traffic crossing the device. Match polling rates with process CPU and changes in CPU queue or policing drops. Cumulative totals alone cannot establish timing. Reduce or stagger polling in a separate trial only if the relationship is repeatable. For persistent physical errors, collect peer counters, optics and reset history and pursue the platform case. [Supervisor examples](#ref12) and [control-plane troubleshooting](#ref11) apply only where the model matches.

### WLC high availability · 2/5

First classify unexpected switchover, failure to take over, or traffic loss after successful takeover. On a 9800 SSO pair, collect both peers' state and switchover reason, redundancy-port topology, RMI addresses, gateway configuration and failure threshold. Cisco's 17.10 example uses consecutive misses. A single refresh is insufficient evidence. An unrelated remote route may never carry these probes. Verify standby readiness, active-only versus dual gateway loss and whether an RP link traverses switching. After takeover, check learning of the new active address and any rejected gratuitous ARP. Repair the proven path before considering timer changes. Use the actual platform guide for other designs. [HA quick start](#ref9) and [17.10 HA guide](#ref10).

### Phone freeze · 2/5

Record model, firmware, visible display, keypad response, audio direction, power, uptime and Unified CM registration. Preserve a phone problem report before reboot. If keys and display lock while registration and traffic remain normal, reduce to 1/5 and pursue firmware or hardware. If a PC action interrupts a shared port and the phone loses registration, raise the network hypothesis to 3/5 or higher with direct evidence. Verify VLAN tagging, discovery, DHCP, provisioning and a call during a controlled PC policy change in the lab. Check global voice bounce and block settings, SecureConnector status and CLI-based detection. [Global settings](#ref2), [voice network design](#ref13) and [phone troubleshooting](#ref14).

## Reversible test and acceptance

1. **Network operations** identifies a pilot and comparison switch. Match topology, model, load and policy exposure. Preserve policy exports, active restrictions, AAA records and time offsets. Avoid production replay of a suspected destructive write.
2. **Security operations** confirms compensating controls, test duration, rollback authority and how it will verify quarantines. Stop All can remove active restrictions. Ignoring a port can release existing actions. Removing a device can leave policy changes behind. See [management behavior](#ref4) and [permissions](#ref1).
3. **Forescout administrator** changes only the redundant-address ARP write permission on the pilot if enabled and approved. Keep other controls unchanged. Confirm writes cease. If already disabled, investigate another appliance, script, credential or normal aging before any trial.
4. **Service owners** compare equivalent periods with multiple real trigger opportunities. Measure successful writes per trigger, time without a usable adjacency, lost probes per flow, AP rejoins per AP-hour, supervisor events, HA reasons and phone resets or registration losses. Keep unaffected devices as controls. Do not induce a production HA event.
5. **Incident commander** stops the test if isolation, service or endpoint identity worsens. Restore the approved previous configuration if safe, verify enforcement and escalate if rollback would recreate the fault. A period with no relevant triggers is inconclusive. Require matching event order and repeatable recovery before closure.

## Timeline worksheet

Use one row per observed event. Keep a separate evidence file for secrets and unredacted captures.

| UTC and offset | Device and VRF | IP, MAC and port | Policy or actor | Command or SET result | Route, ARP and forwarding change | Service effect and duration | Evidence ID |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## Primary sources

<a id="ref1"></a>
1. [Forescout · Switch configuration parameters](https://docs.forescout.com/modules-plugins/network-discovery/switch-plugin/switch-plugin/switch-configuration-parameters.htm) — ARP permissions, Cisco methods, release of restrictions and VoIP discovery.

<a id="ref2"></a>
2. [Forescout · Global configuration options](https://docs.forescout.com/modules-plugins/network-discovery/switch-plugin/switch-plugin/global-configuration-options-for-the-switch-plugin.htm) — VoIP bounce, host limits and virtual MAC filters.

<a id="ref3"></a>
3. [Forescout · Switch-related policies](https://docs.forescout.com/modules-plugins/network-discovery/switch-plugin/switch-plugin/switch-related-policies.htm) — Assign to VLAN behavior and port eligibility.

<a id="ref4"></a>
4. [Forescout · Managed switch information](https://docs.forescout.com/modules-plugins/network-discovery/switch-plugin/switch-plugin/managed-switch-information.htm) — Export, Stop All and removal behavior.

<a id="ref5"></a>
5. [Forescout · Switch plugin 8.17.1](https://docs.forescout.com/modules-plugins/network-discovery/switch-plugin/switch-plugin/whats-new-switch-plugin-v8171.htm) — SW-7979 and the difference between permission and execution.

<a id="ref6"></a>
6. [Cisco · Catalyst 9000 IPv4 hardware](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/217714-understand-ipv4-hardware-resources-on-ca.html) — Forwarding information base and adjacency resources.

<a id="ref7"></a>
7. [Cisco · Incomplete CEF adjacencies](https://www.cisco.com/c/en/us/support/docs/ip/express-forwarding-cef/17812-cef-incomp.html) — General CEF principles. Validate actual IOS XE behavior.

<a id="ref8"></a>
8. [Cisco · AP join and disconnects](https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/218396-troubleshoot-catalyst-9800-ap-join-or-di.html) — AP uptime, disconnect reasons and packet captures.

<a id="ref9"></a>
9. [Cisco · 9800 HA configuration](https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220277-configure-high-availability-sso-on-catal.html) — Switchover history, gateway loss and redundancy links.

<a id="ref10"></a>
10. [Cisco · 9800 HA, IOS XE 17.10](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-10/config-guide/b_wl_17_10_cg/m_vewlc_high_availability.html) — Gateway reachability detection and recovery states.

<a id="ref11"></a>
11. [Cisco · Catalyst control plane](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-switch/221841-troubleshoot-control-plane-operations-on.html) — CPU queues, policers and counter interpretation.

<a id="ref12"></a>
12. [Cisco · 9400 supervisor engines](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9400-series-switches/nb-06-cat9400-ser-sup-eng-data-sheet-cte-en.html) — Supervisor product IDs and uplink capabilities.

<a id="ref13"></a>
13. [Cisco · 8800 network interaction](https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_01.html) — Voice and data VLANs on a shared port.

<a id="ref14"></a>
14. [Cisco · 8800 troubleshooting](https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_01110.html) — Phone registration, resets and network outages.

<a id="ref15"></a>
15. [Cisco · HSRP versions](https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/network-services/network-services/m_fhp-hsrp-0.html) — Virtual MAC ranges for HSRPv1 and HSRPv2.

<a id="ref16"></a>
16. [Cisco · Dynamic ARP inspection](https://www.cisco.com/c/en/us/support/docs/switches/lan-switch-software/222274-troubleshoot-dynamic-arp-inspection-dai.html) — Binding checks and dropped ARP packets.

<a id="ref17"></a>
17. [Forescout · Cisco WLAN Role action](https://docs.forescout.com/modules-plugins/network-discovery/wireless-plugin/wireless-plugin/using-wlan-role-action-with-cisco-wlan-controllers.htm) — Client reauthentication on Cisco controllers.

<a id="ref18"></a>
18. [Cisco · Catalyst SNMP guide](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/mgmt/management-configuration-guide/snmp-configuration.html) — Monitoring limits and SNMP security.
