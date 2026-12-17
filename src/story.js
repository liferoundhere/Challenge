export const slides=[
['Incident assessment','Forescout and|Cisco Catalyst 9000','Could switch enforcement explain the campus outages?','rack',[],[], '17 December 2026'],
['Executive finding','Start with the|ARP deletions','Forescout can clear switch ARP entries. The evidence so far does not establish a single cause for all five symptoms.','fork',[
['What support found','The team traced deletion activity to the Forescout server IP and confirmed write access. The customer reports a recent move from monitoring to enforcement.'],
['What remains open','We have no transaction record, topology or device logs. The next question is whether a write removed a live next-hop mapping and interrupted forwarding.'],
['First decision','Preserve evidence, then test the ARP write permission on one affected switch with change approval. Keep security controls in place.']],[1,6,7],'The incident description comes from the support team. Vendor guides establish capabilities.'],
['Assessment','How much does|Forescout explain?','Scores rank the evidence for a contribution to each outcome. They are judgments, not statistical probabilities.','score',[
['ARP deletion by Forescout',4,'Support traced the source IP. The exact write is missing.'],
['ECMP forwarding loss',3,'A live next hop would have to lose its usable adjacency.'],
['Access point flaps',3,'An access port action or prolonged path loss could cause a rejoin.'],
['Supervisor 1 connectivity',2,'No evidence yet links polling or writes to this supervisor.'],
['Controller HA trouble',2,'The affected path must matter to the actual HA configuration.'],
['Phone freezes',2,'A call drop fits better than a frozen user interface.'],
['Direct route deletion',1,'The documented cleanup targets address mappings.']],[1,2,3,6,8,9,11,14],'1  Little support     2  Indirect     3  Plausible     4  Strong lead     5  Verified locally'],
['Switch plugin','What triggers|ARP cleanup?','Check the separate ARP write setting “Clear Redundant IP Addresses associated with MAC Address” on the affected device.','arp',[
['Discovery','A query can find several IPs for one MAC. The default 600-second interval governs reads. It does not schedule unconditional deletions.'],
['Enforcement','Assign to VLAN, Provision VLAN, a MAC-based endpoint ACL or Switch Block can trigger cleanup. Deleting an endpoint from eyeSight can also trigger it.'],
['Selection','Match each removed IP to its MAC, interface and routing instance (VRF). Check for legitimate shared MACs. ECMP alone does not imply one MAC serves multiple IPs.']],[1,5],'Check the installed plugin build. Release 8.17.1 describes a fix for failed CLI cleanup (SW-7979).'],
['Attribution','Which operation|actually ran?','Cisco automatic ARP access prefers CLI when enabled and otherwise uses SNMP. A VLAN write can use a different method.','trace',[
['Command line','Match the account and source to command accounting. Record the exact command, target, result and table change. An SSH connection alone cannot identify the command.'],
['SNMP','Match a SET request to its response, object, instance and resulting state. GET traffic only shows polling. For encrypted sessions, use the authorized audit records at each end.'],
['Other paths','Check the policy history for scripts, API calls or RADIUS changes of authorization. A normal host move or an expired entry can also explain a missing mapping.']],[1,18],'A source address identifies a lead. The transaction identifies the action.'],
['Routing   /   3 of 5','A route can survive|a forwarding failure','Equal-cost multipath routing (ECMP) can send different flows toward different next hops. One missing Ethernet rewrite could affect only some flows.','ecmp',[
['Confirm the path','Capture the prefix in the routing table, the Cisco Express Forwarding (CEF) entry, next-hop ARP and hardware adjacency in the same VRF.'],
['Measure the gap','Compare a failing flow with one using another path. Time the ARP reply and forwarding recovery. Quick relearning with no loss weakens this theory.'],
['Remediate','Restrict confirmed cleanup on routed devices. If replies fail, check VLAN reachability, ARP inspection drops and peer health. If routes vanish first, inspect routing peers, BFD and tracking.']],[6,7,16],'Illustration only. Verify how the actual ASIC handles an unresolved member.'],
['Wireless   /   3 of 5','Did the access point|lose power or its tunnel?','A VLAN action can bounce an eligible non-voice access port. A link interruption alone does not establish a power cycle.','wifi',[
['Short system uptime','Compare AP reload reasons and crashes with switch link, inline power and policy history. Investigate cabling and power if those events came first.'],
['Long uptime, recent join','Check CAPWAP disconnect reasons and retransmissions at both ends. Map affected APs to a common switch, VLAN or routed path. Check for a controller event first.'],
['Remediate','Exclude AP interfaces from endpoint actions after reviewing current restrictions. Restore the intended management VLAN and verify stable joins under normal load.']],[3,8,17],'If only clients disconnect, check WLAN Role reauthentication. That action targets a client.'],
['Switching   /   2 of 5','What does|“Sup 1” identify?','Confirm whether the report refers to a supervisor model, chassis slot, active role or physical uplink. Capture the product ID and IOS XE release.','sup',[
['Management only','Compare polling bursts with CPU history, process utilization and increases in punt or control-plane policing drops. A slow management session can coexist with healthy forwarding.'],
['Transit loss','Map affected flows to a physical port. Check CRC errors, optics, port-channel changes, module resets, redundancy history and peer logs. Compare an unaffected path.'],
['Remediate','Stagger polling only if load tracks loss. Preserve control-plane protection. Escalate persistent slot-specific errors or resets to Cisco TAC with diagnostics.']],[1,11,12],'The evidence provides little support for Forescout causing a physical supervisor failure.'],
['Wireless HA   /   2 of 5','Which HA event|did the controller record?','For a Catalyst 9800 pair, verify stateful switchover (SSO), redundancy port (RP), redundancy management interface (RMI) and gateway monitoring.','ha',[
['Unexpected takeover','For “Active lost GW”, match failed gateway checks on the active controller with successful standby checks. A remote ECMP failure may bypass this local test entirely.'],
['No takeover','Check standby readiness and whether both peers lost the gateway. Investigate RP faults, power or crashes separately. A direct RP cable bypasses switch enforcement.'],
['Service loss after takeover','Trace gratuitous ARP and MAC learning from the new active. Protect the management VLAN and switched HA links. Correct confirmed filtering or path faults.']],[9,10,16],'IOS XE 17.10 describes one-second probes and eight consecutive misses by default. Verify live settings.'],
['Collaboration   /   2 of 5','What did the|phone stop doing?','A PC and phone can share one physical switch port while using separate data and voice VLANs. A data VLAN change alone need not disrupt voice.','phone',[
['Call drop or registration loss','Optional VoIP port bouncing can disconnect calls. Check the PC policy action, link and power events, phone reset cause and Unified CM registration time.'],
['Frozen keypad or display','If the phone stays registered and the link remains stable, lower the score to 1/5. Save a problem report before rebooting and compare model, firmware and crash logs.'],
['Remediate','Verify CLI-based voice detection where required. Disable shared-port bounce and block where appropriate. Validate the voice VLAN, DHCP, provisioning and a test call.']],[1,2,13,14],'A matching shared-port interruption raises call disruption to 3/5 pending transaction evidence.'],
['Policy safeguards','Where enforcement|should stop','Build an explicit list of eligible endpoint ports. Treat infrastructure, mixed-use ports and routing devices separately.','shield',[
['Infrastructure','Review APs, controller uplinks, trunks, port channels, routed links and HA paths. Forescout excludes recognized trunk endpoints from Assign to VLAN. Check classifications and other actions separately.'],
['Shared ports','Verify voice detection and neighbor discovery. A phone can fall outside the endpoint count. Review pre-connect ACLs separately from VLAN, block and bounce settings.'],
['Routing devices','Prefer read-only monitoring where writes serve no business need. Check ARP permission separately. Port exclusions alone do not establish protection against ARP cleanup.']],[1,2,3,15],'Check virtual MAC filters against actual addresses. The listed HSRPv1 pattern misses the HSRPv2 range.'],
['Evidence collection','Reconstruct|one incident','Start with one affected IP and one unaffected comparison. Normalize timestamps to UTC and record clock offsets before ordering events.','timeline',[
['Before','Save topology, device versions, policy revisions, plugin build, configured methods and active restrictions. Capture baseline routes, ARP and working flows.'],
['During','Join the policy ID and action result to the switch transaction. Record port or VRF, IP, MAC and observed state change. Measure packet loss and its duration.'],
['After','Check whether the mapping or port recovers before service returns. Compare AP, controller and phone logs. A switchover can itself produce ARP traffic.']],[1,6,8,9,14],'Collect both successful and failed actions. Preserve original timestamps and redact credentials.'],
['Controlled test','Change only|one permission','Use an approved maintenance window with network and security owners present. Choose a comparable control switch and define rollback criteria.','toggle',[
['Baseline','Export the configuration and record restrictions. Count relevant writes, unresolved-neighbor time and flow loss over representative busy periods and policy cycles.'],
['Pilot','If enabled, turn off only ARP cleanup on one affected Layer 3 switch. Keep reads and unrelated controls stable. Verify that writes stop and watch for stale endpoint mappings.'],
['Stop conditions','If containment weakens, mappings become unreliable or service worsens, stop and use the approved rollback. Reproduce risky writes only in a lab.']],[1,4],'Avoid Stop All. It can remove VLAN, block and ACL restrictions across appliances.'],
['Decision criteria','What would|change the diagnosis?','Compare equal observation periods with similar traffic and enough opportunities for the original fault. A quiet interval alone proves little.','decision',[
['Writes and loss both stop','The cleanup theory gains support if the comparison site still shows both. Confirm the exact trigger in a lab and ask Forescout to validate target selection.'],
['Writes stop, loss continues','Investigate routing, the physical path and endpoint actions independently. Test any port exclusion separately after reviewing which restrictions it would release.'],
['Writes continue','Recheck the managing appliance, inherited settings, automation accounts and transaction method. If evidence shows only reads, revisit aging and failover timing.']],[1,4,7,9],'Use a separate outcome for each symptom. A stable core does not close a phone or HA incident.'],
['Technical appendix','Read-only checks|for the incident bridge','Examples for IOS XE and Catalyst 9800. Confirm syntax, role and VRF on the installed release. Collect short snapshots around the event.','commands',[
['Switch identity and role','show inventory\nshow version\nshow redundancy states'],
['Routing and rewrite','show ip route <prefix>\nshow ip cef <prefix> detail\nshow ip arp <next-hop>\nshow adjacency detail'],
['Access and power','show interfaces <port> switchport\nshow interfaces <port>\nshow power inline <port>\nshow logging'],
['Control plane','show processes cpu history\nshow processes cpu sorted\nshow snmp'],
['Wireless access','show ap uptime\nshow ap cdp nei\nshow ap crash'],
['Controller pair','show redundancy states\nshow redundancy switchover history\nshow wireless stats ap history']],[6,8,9,11,18],'Bound large outputs. Aggregate counters cannot identify a particular writer. Avoid global clears and broad debugging.'],
['Joint escalation','What each team|needs to deliver','Open a joint review around the same timestamp and next hop. Keep the supervisor, HA and phone cases open until each has its own explanation.','mesh',[
['Forescout support','Provide the policy trace and per-device ARP method. Explain how this build chose the IP, whether it cleared one entry or more, and which exclusions it honored.'],
['Cisco TAC','Confirm the routing table, CEF and hardware state during loss. Review platform defects against exact releases, both HA peers and the affected AP and phone records.'],
['Customer operations','Approve a scoped pilot and document rollback. Restore enforcement in stages only after confirming stable traffic, correct endpoint mappings and effective isolation.']],[1,5,6,8,9,14],'Close the case when an observed operation explains the outage and a controlled change prevents recurrence.']
]
