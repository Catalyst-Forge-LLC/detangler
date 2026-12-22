---
title: "Find and repair what repeated edits left disconnected."
description: "After a draft or app has changed many times, Detangler checks for stale references, contradictions, duplicated material, and flows that no longer connect. Review the findings, then use the separate apply skill to repair the ones you select."
order: 0
---

<section class="stage" aria-label="Detangler overview">
<div class="top">
<h1>Find and repair what repeated edits left disconnected.</h1>
<div class="pitch">
<p>Detangler checks a much-edited draft or app for stale references, contradictions, duplicated material, and flows that no longer connect. You pick which findings to repair.</p>
<a class="cta" href="/docs/install">Install Detangler</a>
<p><small>Review leaves the source unchanged. A separate skill applies the findings you name.</small></p>
</div>
</div>
<div class="comb" data-drafts='{"wedding": {"lines": ["See Section 5 for the rain plan.", "5. Parking. Leave cars in the lower field, not on the lane by the barn, so the caterers can turn.", "The ceremony starts at 4:00 on the lawn. Ask guests to be seated by a quarter to, please.", "6. If it rains. Move the chairs into the barn at noon. Ben has the key to the side door.", "7. Recap. The ceremony starts at 4:30 on the lawn. The rest of this section repeats the first."], "reference": "See “If it rains” for the rain plan.", "broken": "Broken reference. Section 5 is now “Parking”. The rain plan moved to “If it rains”.", "repaired": "Repaired. The line now names the section that holds the rain plan."}, "handbook": {"lines": ["See Section 5 if a child feels ill.", "5. Snacks. Check the allergy list on the kitchen door before you open anything at all.", "Pick-up ends at 5:30 every weekday. Two adults stay until the last child has gone home.", "6. If a child is ill. Call the family first, then sit with the child in the quiet room.", "7. Recap. Pick-up ends at 6:00 every weekday. The rest of this section repeats the first."], "reference": "See “If a child is ill” for what to do.", "broken": "Broken reference. Section 5 is now “Snacks”. The advice moved to “If a child is ill”.", "repaired": "Repaired. The line now names the section that helps."}, "hook": {"lines": ["See Section 5 if you need the hook itself.", "5. Why we wait. There are three reasons to wait before shipping the hook change. Current readers still resolve the old key.", "The retry window on the writer path is 30 seconds after a failed invalidation. Support still quotes the previous timeout.", "6. How we invalidate. After every durable write the process calls the invalidation hook. CacheHook is the name of that hook.", "7. Recap. The retry window on the writer path is 90 seconds after a failed invalidation. The rest of this recap is furniture."], "reference": "See “How we invalidate” if you need the hook itself.", "broken": "Broken reference. Section 5 is now “Why we wait”. The hook moved to “How we invalidate”.", "repaired": "Repaired. The line now names the section that holds the hook."}}'>
<div class="demo-bar">
<label class="picker">Comb <select><option value="wedding">A wedding plan</option><option value="handbook">A volunteer handbook</option><option value="hook">A technical note</option></select></label>
</div>
<div class="strands">
<svg viewBox="0 0 1440 440" aria-hidden="true">
<path class="link" d="M104 46C40 46 40 128 104 128"/>
<path class="strand" id="strand-0" d="M0 58.0L20 58.0L40 58.0L60 58.0L80 58.0L100 58.0L120 58.0L140 58.0L160 58.0L180 58.0L200 58.0L220 58.0L240 58.0L260 58.0L280 58.0L300 58.0L320 58.0L340 58.0L360 58.0L380 58.0L400 58.0L420 58.0L440 58.0L460 58.0L480 58.0L500 58.0L520 58.0L540 58.0L560 58.0L580 58.0L600 58.0L620 58.0L640 58.0L660 58.0L680 58.0L700 58.0L720 58.0L740 58.0L760 58.0L780 58.0L800 58.6L820 60.5L840 63.0L860 65.0L880 65.5L900 63.4L920 58.2L940 50.0L960 39.6L980 28.0L1000 16.4L1020 5.9L1040 -2.7L1060 -9.1L1080 -13.6L1100 -17.1L1120 -21.7L1140 -28.0L1160 -36.3L1180 -46.8L1200 -59.0L1220 -72.2L1240 -85.5L1260 -97.5L1280 -107.2L1300 -113.4L1320 -115.0L1340 -111.7L1360 -103.0L1380 -89.4L1400 -71.6L1420 -50.5L1440 -27.4L1460 -3.9L1480 18.8L1500 39.4"/>
<path class="strand" id="strand-1" d="M0 140.0L20 140.0L40 140.0L60 140.0L80 140.0L100 140.0L120 140.0L140 140.0L160 140.0L180 140.0L200 140.0L220 140.0L240 140.0L260 140.0L280 140.0L300 140.0L320 140.0L340 140.0L360 140.0L380 140.0L400 140.0L420 140.0L440 140.0L460 140.0L480 140.0L500 140.0L520 140.0L540 140.0L560 140.0L580 140.0L600 140.0L620 140.0L640 140.0L660 140.0L680 140.0L700 140.0L720 140.0L740 140.0L760 140.0L780 140.0L800 139.8L820 138.8L840 136.3L860 132.6L880 128.0L900 123.1L920 118.3L940 113.7L960 109.1L980 104.1L1000 98.1L1020 90.8L1040 82.2L1060 73.1L1080 64.7L1100 57.9L1120 52.8L1140 50.4L1160 51.5L1180 56.8L1200 66.4L1220 80.1L1240 97.2L1260 116.7L1280 137.3L1300 157.7L1320 176.4L1340 192.2L1360 204.2L1380 211.8L1400 215.0L1420 213.9L1440 209.3L1460 202.2L1480 193.6L1500 184.8"/>
<path class="strand" id="strand-2" d="M0 222.0L20 222.0L40 222.0L60 222.0L80 222.0L100 222.0L120 222.0L140 222.0L160 222.0L180 222.0L200 222.0L220 222.0L240 222.0L260 222.0L280 222.0L300 222.0L320 222.0L340 222.0L360 222.0L380 222.0L400 222.0L420 222.0L440 222.0L460 222.0L480 222.0L500 222.0L520 222.0L540 222.0L560 222.0L580 222.0L600 222.0L620 222.0L640 222.0L660 222.0L680 222.0L700 222.0L720 222.0L740 222.0L760 222.0L780 222.0L800 220.5L820 216.0L840 209.2L860 200.9L880 191.6L900 181.7L920 171.6L940 162.1L960 154.3L980 149.5L1000 149.1L1020 154.5L1040 166.1L1060 183.9L1080 206.5L1100 231.6L1120 257.3L1140 282.2L1160 305.1L1180 324.6L1200 339.9L1220 350.2L1240 355.5L1260 356.0L1280 352.4L1300 345.7L1320 337.2L1340 328.1L1360 319.6L1380 312.7L1400 308.0L1420 305.9L1440 306.3L1460 308.6L1480 312.2L1500 316.1"/>
<path class="strand" id="strand-3" d="M0 304.0L20 304.0L40 304.0L60 304.0L80 304.0L100 304.0L120 304.0L140 304.0L160 304.0L180 304.0L200 304.0L220 304.0L240 304.0L260 304.0L280 304.0L300 304.0L320 304.0L340 304.0L360 304.0L380 304.0L400 304.0L420 304.0L440 304.0L460 304.0L480 304.0L500 304.0L520 304.0L540 304.0L560 304.0L580 304.0L600 304.0L620 304.0L640 304.0L660 304.0L680 304.0L700 304.0L720 304.0L740 304.0L760 304.0L780 304.0L800 304.1L820 304.2L840 303.8L860 303.0L880 302.1L900 301.7L920 302.4L940 304.6L960 308.0L980 312.0L1000 315.4L1020 316.5L1040 314.0L1060 306.9L1080 295.3L1100 279.7L1120 261.2L1140 240.7L1160 219.7L1180 199.6L1200 181.6L1220 166.9L1240 156.4L1260 150.4L1280 149.1L1300 151.9L1320 158.1L1340 166.7L1360 176.8L1380 187.1L1400 196.9L1420 205.5L1440 212.6L1460 218.2L1480 222.9L1500 227.3"/>
<path class="strand" id="strand-4" d="M0 386.0L20 386.0L40 386.0L60 386.0L80 386.0L100 386.0L120 386.0L140 386.0L160 386.0L180 386.0L200 386.0L220 386.0L240 386.0L260 386.0L280 386.0L300 386.0L320 386.0L340 386.0L360 386.0L380 386.0L400 386.0L420 386.0L440 386.0L460 386.0L480 386.0L500 386.0L520 386.0L540 386.0L560 386.0L580 386.0L600 386.0L620 386.0L640 386.0L660 386.0L680 386.0L700 386.0L720 386.0L740 386.0L760 386.0L780 386.0L800 385.8L820 385.3L840 384.6L860 383.5L880 381.2L900 376.9L920 369.5L940 358.2L960 342.5L980 323.0L1000 300.9L1020 278.2L1040 257.7L1060 242.2L1080 233.9L1100 233.0L1120 237.2L1140 246.0L1160 258.6L1180 273.9L1200 290.8L1220 307.9L1240 324.2L1260 338.8L1280 351.3L1300 361.4L1320 369.3L1340 375.7L1360 381.2L1380 386.8L1400 393.2L1420 401.1L1440 411.0L1460 422.9L1480 436.5L1500 451.2"/>
<text class="ref" dy="-9"><textPath href="#strand-0" startOffset="116">See Section 5 for the rain plan.</textPath></text>
<text dy="-9"><textPath href="#strand-1" startOffset="116">5. Parking. Leave cars in the lower field, not on the lane by the barn, so the caterers can turn.</textPath></text>
<text dy="-9"><textPath href="#strand-2" startOffset="116">The ceremony starts at 4:00 on the lawn. Ask guests to be seated by a quarter to, please.</textPath></text>
<text dy="-9"><textPath href="#strand-3" startOffset="116">6. If it rains. Move the chairs into the barn at noon. Ben has the key to the side door.</textPath></text>
<text dy="-9"><textPath href="#strand-4" startOffset="116">7. Recap. The ceremony starts at 4:30 on the lawn. The rest of this section repeats the first.</textPath></text>
</svg>
<img src="/art/comb.webp" alt="" width="911" height="737">
</div>
<div class="drag">
<label>Drag the comb through the draft<input type="range" min="0" max="100" value="55"></label>
<p aria-live="polite">Broken reference. Section 5 is now “Parking”. The rain plan moved to “If it rains”.</p>
</div>
</div>
</section>

<figure class="worked-example" id="one-example" tabindex="-1">
<figcaption>Send readers to the section that actually has the answer</figcaption>
<p class="example-context">From the worked-over-note fixture: headings moved during editing, but an old numbered reference survived.</p>
<section class="example-step" aria-labelledby="example-step-1">
<h2 id="example-step-1"><span>1 · Edited draft</span> The pointer sends readers to the wrong section</h2>
<blockquote><p>See Section 5 if you need the hook itself.</p></blockquote><p>Section 5 is now <strong>Why we wait</strong>. The hook is under <strong>How we invalidate</strong>, now section 6.</p>
</section>
<section class="example-step example-report" aria-labelledby="example-step-2">
<h2 id="example-step-2"><span>2 · Detangler report</span> Locate the stale reference</h2>
<p><strong>F-004 · broken · misdirected</strong><br><code>s3 (line 23)</code></p><p><strong>Action:</strong> Point at s5 (How we invalidate), or name the hook section by title.</p><p>The report uses stable section IDs; <code>s5</code> identifies the heading now numbered 6.</p>
</section>
<section class="example-step" aria-labelledby="example-step-3">
<h2 id="example-step-3"><span>3 · Author-applied repair</span> Name the destination readers need</h2>
<blockquote><p>See “How we invalidate” if you need the hook itself.</p></blockquote><p class="example-payoff">The reader can find the hook without chasing an obsolete section number.</p><p>The author can make this one edit or ask the Apply skill to address <code>F-004</code>.</p>
</section>
<p class="value-note">The finding comes from the sample report. The repaired sentence is an illustrative author edit; review alone leaves the draft unchanged.</p>
<p class="example-links"><a href="/docs/sample-report">Read the full draft report</a> · <a href="/docs/sample-app-report">See a different example for apps</a></p>
</figure>

## What it reads, writes, and changes

| | |
| --- | --- |
| Reads | A long draft, a named set of pages, or a shipped app or site |
| Writes | `report.md` in a folder next to the work |
| Changes | Nothing during review. Naming finding ids applies those. “Apply the report” authorizes every finding marked broken. The agent states those ids before editing. Other classes need separate approval |

## Draft or application

Choose Draft for prose and document sets. Choose App for screens, navigation, and user flows. Install the matching Apply skill only when you want it to work approved findings. A documentation set is the draft route unless you are reviewing interaction flows.

<div class="comparison-scroll" role="region" aria-label="Draft and application review comparison" tabindex="0">

| | Drafts | Programs |
| --- | --- | --- |
| Skill | `detangler` | `detangler-app` |
| Apply | `detangler-apply` | `detangler-app-apply` |
| Object | A long draft, or a named set of pages | An app, a site, an iterated product |
| A defect it can report | “See Resources” after Resources was deleted | A Settings item that goes nowhere |

</div>

[Follow one ticket through Dispatch Desk](/docs/report#following-an-item). Send it from Queue to Bench, then find it in Search. Does the result count match the number of tickets you actually created?

## After the report

Install the matching apply skill. Name finding ids to apply those. “Apply the report” authorizes every finding marked broken. The agent states those ids before editing. Intentional-but-verify and judgment-call findings need separate approval.

## Findings

<div class="comparison-scroll" role="region" aria-label="Finding types and examples" tabindex="0">

| Kind | Means | Drafts | Programs |
| --- | --- | --- | --- |
| **Broken** | Wrong as written | “See the Resources section” after Resources was deleted | A button that goes to a deleted route |
| **Intentional but verify** | Looks deliberate, check it | A term used two sections before it is defined | Two Settings screens, user vs admin |
| **Judgment call** | Reasonable people would differ | Two sections covering the same ground | Two create-flows that still agree |

</div>

## Optional neighbors

Detangler is a structural pass. You can finish a review without other products.

- [Smell Check](https://smellcheck.dev) reviews prose register.
- [Misemphasis](https://misemphasis.com) reviews likely readings.
- [Cold-eye](https://coldeye.dev) checks whether a newcomer can use what you are about to ship.

Grammar, tone, lint, and file cleanup stay out.

Built by [Catalyst Forge LLC](https://catalystforge.com/tools/). MIT.

<script src="/comb.js" defer></script>
