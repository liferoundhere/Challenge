# Forescout and Cisco Catalyst 9000

Independent technical assessment of reported ARP deletions, ECMP forwarding loss, access point flaps, supervisor connectivity, wireless controller failover and Cisco IP phone freezes.

- [Read the investigation](Investigation.md) for the evidence, competing explanations, vendor references and controlled test plan.
- [View the 21-slide PDF](Field-Briefing.pdf) for a static version with linked sources.
- [Download the interactive presentation](https://raw.githubusercontent.com/liferoundhere/Challenge/main/Briefing.html) and open the saved HTML file in a browser. It runs offline. Use **F** for full screen, **M** for contents and the arrow keys to navigate. Slide 7 lets you compare three forwarding scenarios.

The scores reflect the available evidence. Confirm the actual switch operation and its timing against service loss before assigning root cause.

## Rebuild the presentation

With Node.js and npm installed, run the following from the repository root.

```sh
cd src
npm ci
npm run build
```

The build writes `Briefing.html` in the repository root. The PDF is a separate snapshot. Edit slide copy in `src/story.js`, references in `src/refs.json` and the interactive example in `src/model.js`.
