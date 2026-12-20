import type { ReactNode } from 'react'

/*
 * A small engraved illustration for every decision in the story, drawn for
 * what that particular choice does (a closed eye for "I didn't see", a name
 * card for "I say the name", a ballot box for "let's vote"). Line drawings on a
 * 48×48 grid, stroked in the current colour; decoration only (aria-hidden).
 */

const P = (d: string) => <path d={d} />

const art: Record<string, ReactNode> = {
  // I · morning — what matters most
  'morning-good': (
    <>
      <ellipse cx="24" cy="19" rx="10" ry="12" />
      <ellipse cx="24" cy="19" rx="7" ry="9" />
      {P('M24 31v8M17 41h14')}
      {P('M22 17.5c0-1.6 2-2.4 2-.4 0-2 2-1.2 2 .4 0 1.6-2 2.8-2 3.6 0-.8-2-2-2-3.6z')}
    </>
  ),
  'morning-pain': (
    <>
      {P('M13.5 27.5l14-14a5 5 0 0 1 7 7l-14 14a5 5 0 0 1-7-7z')}
      {P('M19.5 21.5l7 7')}
      <circle cx="21" cy="26" r=".8" />
      <circle cx="24" cy="23" r=".8" />
      <circle cx="24" cy="27" r=".8" />
      <circle cx="27" cy="24" r=".8" />
    </>
  ),
  'morning-free': (
    <>
      {P('M8 40V22a10 10 0 0 1 20 0v18M8 40h20M13 40V20M18 40V12M23 40V20')}
      {P('M28 26l6-8')}
      {P('M31 14c2-3 6-4 9-2-1 1-1 3-3 4 2 1 3 3 3 5-3 0-5-1-6-3-1 2-3 3-5 3 0-3 1-5 2-7z')}
    </>
  ),
  'morning-many': (
    <>
      <circle cx="24" cy="15" r="4.5" />
      <circle cx="12" cy="20" r="3.8" />
      <circle cx="36" cy="20" r="3.8" />
      {P('M15 38c0-6 4-11 9-11s9 5 9 11M5 36c0-5 3-9 7-9 2 0 3.5.8 4.6 2M43 36c0-5-3-9-7-9-2 0-3.5.8-4.6 2')}
    </>
  ),
  // II · the store — what do you tell Kamal?
  'store-lie': (
    <>
      {P('M8 24c4-5 9.5-7.5 16-7.5S36 19 40 24')}
      {P('M8 24c4 4 9.5 6 16 6s12-2 16-6')}
      {P('M13 29l-2 4M19 31l-1 4.5M24 31.5V36M29 31l1 4.5M35 29l2 4')}
    </>
  ),
  'store-truth': (
    <>
      {P('M8 12h28a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H20l-7 6v-6H8a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z')}
      <circle cx="22" cy="19" r="3.2" />
      {P('M16 27c1-3 3.4-4.5 6-4.5s5 1.5 6 4.5')}
    </>
  ),
  'store-quiet': (
    <>
      {P('M8 10h32a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z')}
      <circle cx="16" cy="21" r="1.3" />
      <circle cx="24" cy="21" r="1.3" />
      <circle cx="32" cy="21" r="1.3" />
      {P('M10 30L38 12')}
    </>
  ),
  // III · home — Murad asks you to join
  'home-join': (
    <>
      {P('M3 28l11-7h7l9 5c2 1.2 1.6 4-.8 4H24')}
      {P('M45 28l-11-7h-6l-8 6c-1.6 1.2-.7 3.8 1.4 3.4L25 30')}
      {P('M19 32l3.5 3.5M22.5 30.5l3.5 3.5M26 30l3 3')}
      {P('M14 21l-3 13M34 21l3 13')}
    </>
  ),
  'home-refuse': (
    <>
      {P('M17 26V12a2.5 2.5 0 0 1 5 0v11M22 23V9a2.5 2.5 0 0 1 5 0v14M27 23V11a2.5 2.5 0 0 1 5 0v13M32 24v-7a2.5 2.5 0 0 1 5 0v10c0 8-5 13-12 13-5 0-8-3-10-7l-4-7a2.4 2.4 0 0 1 4-2.6L17 26')}
    </>
  ),
  // IV · the night — Rauf is hurt
  'night-stay': (
    <>
      {P('M14 8l5 1 2 8-4 3c2 5 5 8 10 10l3-4 8 2 1 5c0 3-3 5-6 5C20 38 10 28 10 14c0-3 2-6 4-6z')}
      {P('M33 9h4v4h4v4h-4v4h-4v-4h-4v-4h4z')}
    </>
  ),
  'night-run': (
    <>
      <rect x="22" y="16" width="12" height="20" rx="2.5" />
      {P('M24 16v-4h8v4M28 21v8M24 25h8')}
      {P('M4 20h12M7 26h9M10 32h6')}
    </>
  ),
  'night-split': (
    <>
      {P('M24 42V26')}
      {P('M24 26c0-6-4-10-12-12M24 26c0-6 4-10 12-12')}
      {P('M9 11l3 3-4 1M39 11l-3 3 4 1')}
      <circle cx="24" cy="42" r="1.5" />
    </>
  ),
  // V · the owner asks for a name
  'owner-name': (
    <>
      <rect x="6" y="12" width="36" height="24" rx="3" />
      <circle cx="16" cy="23" r="4" />
      {P('M10 32c1-3 3.3-4.5 6-4.5s5 1.5 6 4.5M26 20h11M26 25h11M26 30h7')}
      {P('M20 12V8h8v4')}
    </>
  ),
  'owner-silent': (
    <>
      <rect x="12" y="21" width="24" height="18" rx="3" />
      {P('M16 21v-5a8 8 0 0 1 16 0v5')}
      <circle cx="24" cy="29" r="2.5" />
      {P('M24 31.5V35')}
    </>
  ),
  'owner-help': (
    <>
      {P('M8 20h32l-3 20H11z')}
      {P('M15 20l5-10M33 20l-5-10')}
      {P('M17 26v8M24 26v8M31 26v8')}
    </>
  ),
  // VI · the written statement
  'statement-sign': (
    <>
      {P('M10 6h20l8 8v28H10z')}
      {P('M30 6v8h8M15 18h14M15 23h18M15 28h10')}
      {P('M15 37c3-3 5 1 7-1s2-3 4-1')}
      {P('M30 38l12-12 3 3-12 12-4 1z')}
    </>
  ),
  'statement-fact': (
    <>
      {P('M8 6h20l8 8v28H8z')}
      {P('M28 6v8h8M13 18h12M13 23h10')}
      <circle cx="28" cy="31" r="6" />
      {P('M32.5 35.5L40 43')}
      <circle cx="28" cy="31" r="1.6" />
    </>
  ),
  // VII · the pharmacy rule
  'pharmacy-same': (
    <>
      {P('M12 8h24v32H12z')}
      {P('M12 8c-3 0-4 2-4 4s1 4 4 4M36 32c3 0 4 2 4 4s-1 4-4 4')}
      {P('M17 16h14M17 21h14')}
      {P('M18 28h12M18 32h12')}
    </>
  ),
  'pharmacy-bend': (
    <>
      {P('M6 24h12')}
      <rect x="20" y="14" width="4" height="20" rx="1" />
      {P('M10 30c0 8 8 10 14 10s14-3 14-12V14')}
      {P('M34 18l4-5 4 5')}
    </>
  ),
  'pharmacy-pay': (
    <>
      <ellipse cx="16" cy="30" rx="9" ry="3.5" />
      {P('M7 30v5c0 2 4 3.5 9 3.5s9-1.5 9-3.5v-5M7 25v5M25 25v5')}
      <ellipse cx="16" cy="25" rx="9" ry="3.5" />
      <rect x="31" y="14" width="9" height="22" rx="2" />
      {P('M33 14v-4h5v4M31 22h9M35.5 26v6')}
    </>
  ),
  // VIII · two calls at once
  'calls-murad': (
    <>
      {P('M7 22L24 9l17 13M11 19v21h26V19')}
      {P('M21 25h6v4h4v6h-4v4h-6v-4h-4v-6h4z')}
    </>
  ),
  'calls-rauf': (
    <>
      {P('M17 9a10 10 0 1 0 9 15 8 8 0 0 1-9-15z')}
      <circle cx="35" cy="32" r="5" />
      {P('M35 22v3M35 39v3M25 32h3M42 32h3M28 25l2 2M40 37l2 2M42 25l-2 2M28 39l2-2')}
    </>
  ),
  'calls-both': (
    <>
      <circle cx="24" cy="25" r="15" />
      {P('M24 25V15M24 25l8 5')}
      {P('M15 5l-4 4M33 5l4 4M18 7h-6M30 7h6')}
    </>
  ),
  // IX · tea afterwards — what you take from it
  'tea-sooner': (
    <>
      {P('M14 6h20M14 42h20M16 6c0 10 8 12 8 18s-8 8-8 18M32 6c0 10-8 12-8 18s8 8 8 18')}
      {P('M19 37h10')}
      {P('M38 18l6 6-6 6M44 24h-8')}
    </>
  ),
  'tea-limit': (
    <>
      <circle cx="24" cy="20" r="4" />
      {P('M17 32c0-4 3-7 7-7s7 3 7 7')}
      {P('M6 40V24M14 40V24M34 40V24M42 40V24M6 30h8M34 30h8M6 36h8M34 36h8')}
      {P('M4 40h40')}
    </>
  ),
  'tea-both': (
    <>
      {P('M24 8v32M16 40h16M8 14h32')}
      {P('M8 14l-5 11c1 2 3 3 5 3s4-1 5-3zM40 14l-5 11c1 2 3 3 5 3s4-1 5-3z')}
      {P('M5 24h6')}
      {P('M40 23.5c0-1.6 1.6-2.4 1.6-.4 0-2 1.6-1.2 1.6.4 0 1.2-1.6 2.2-1.6 2.6 0-.4-1.6-1.4-1.6-2.6z')}
    </>
  ),
  // after the night — the bread
  'bread-keep': (
    <>
      {P('M8 28c0-8 7-13 16-13s16 5 16 13v6a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z')}
      {P('M16 20l3 6M23 18l2 7M30 19l2 6')}
    </>
  ),
  'bread-rule': (
    <>
      {P('M10 6h22v36H10z')}
      {P('M15 14h12M15 19h12')}
      {P('M15 26h7')}
      {P('M15 26h12M15 31h8')}
      {P('M30 38l12-14 3 2.5-12 14-4 1z')}
    </>
  ),
  'bread-together': (
    <>
      <circle cx="16" cy="14" r="4.5" />
      <circle cx="32" cy="14" r="4.5" />
      {P('M8 40V28c0-5 3.5-8 8-8 3 0 5 1 6.5 3M40 40V28c0-5-3.5-8-8-8-3 0-5 1-6.5 3M22 31l2-2 2 2')}
      {P('M20 28c1.3 1.6 2.6 2.5 4 2.5s2.7-.9 4-2.5')}
    </>
  ),
  // after the night — who carries the blame
  'cast-collect': (
    <>
      {P('M14 14h20v4c3 2 4 5 4 9v9a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4v-9c0-4 1-7 4-9z')}
      {P('M14 10h20v4H14z')}
      <circle cx="20" cy="31" r="3" />
      <circle cx="28" cy="29" r="3" />
      <circle cx="24" cy="35" r="2.5" />
      {P('M24 4v4M21 7l3 3 3-3')}
    </>
  ),
  'cast-murad': (
    <>
      {P('M6 10h18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-5 4v-4H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z')}
      {P('M42 22H30a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h3v4l5-4h4a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3z')}
      {P('M29 9h10M35 5l4 4-4 4')}
    </>
  ),
  'cast-own': (
    <>
      {P('M4 32l6-2c3-1 6-1 8 0l7 3c2 1 2 4-1 4h-7M10 30v12l18-2 14-8c2-1 1-4-1-4l-12 4')}
      <circle cx="30" cy="14" r="7" />
      {P('M30 10.5v7M27.5 12.5h3.8a1.6 1.6 0 0 1 0 3.2h-2.6')}
    </>
  ),
  // after the night — the credit ledger
  'ledger-ask': (
    <>
      {P('M8 8h32a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z')}
      {P('M20 16a4 4 0 1 1 5.5 3.7c-.9.4-1.5 1.2-1.5 2.1v1.2')}
      <circle cx="24" cy="27" r=".9" />
    </>
  ),
  'ledger-open': (
    <>
      {P('M24 12c-5-3-12-3-18-1v27c6-2 13-2 18 1 5-3 12-3 18-1V11c-6-2-13-2-18 1zM24 12v27')}
      {P('M10 18h9M10 23h9M10 28h7M29 18h9M29 23h9M29 28h7')}
    </>
  ),
  'ledger-sabina': (
    <>
      {P('M4 34l7-3c3-1 6-1 9 .5l5 2.5c2 1 1.5 3.5-1 3.5h-6M11 31v11l17-1 13-8c2-1.4 1-4-1.5-3.4L30 33')}
      {P('M28 23c-6-4-9-7-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 4-3 7-9 11z')}
    </>
  ),
  // after the night — the neighbours on the stairs
  'stairs-fix': (
    <>
      {P('M31 6a8 8 0 0 0-7.5 10.5L8 32a3.2 3.2 0 0 0 4.5 4.5L28 21a8 8 0 0 0 10.5-7.5l-5 5-4.5-1-1-4.5z')}
      {P('M26 42h18M32 36h12')}
    </>
  ),
  'stairs-sorry': (
    <>
      {P('M24 26v16')}
      {P('M24 34c-4 0-7-2-8-6 4 0 7 2 8 6zM24 30c3 0 6-2 7-5-3 0-6 2-7 5z')}
      <circle cx="24" cy="15" r="3" />
      {P('M24 9v-3M24 21v3M18 15h-3M30 15h3M19.8 10.8l-2-2M28.2 19.2l2 2M28.2 10.8l2-2M19.8 19.2l-2 2')}
    </>
  ),
  'stairs-stand': (
    <>
      {P('M14 10h20M16 14h16M12 42h24M14 38h20')}
      {P('M18 14v24M24 14v24M30 14v24')}
      {P('M12 10l12-5 12 5')}
    </>
  ),
  // the eve of the meeting
  'eve-count': (
    <>
      <rect x="6" y="26" width="14" height="12" />
      <rect x="20" y="26" width="14" height="12" />
      <rect x="13" y="14" width="14" height="12" />
      {P('M13 26v4M27 26v4M20 14v4')}
      {P('M37 12h7M37 18h7M37 24h5M35.5 12l.8.8 1.4-1.6')}
    </>
  ),
  'eve-bridge': (
    <>
      {P('M6 9h18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-5 4v-4H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z')}
      {P('M42 21H24a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h9l5 4v-4h4a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3z')}
      {P('M9 16h12M27 28h12')}
    </>
  ),
  'eve-dignity': (
    <>
      <rect x="6" y="13" width="36" height="24" rx="2" />
      {P('M6 15l18 13 18-13')}
      <circle cx="24" cy="31" r="4" />
      {P('M22.5 31h3')}
    </>
  ),
  'eve-step': (
    <>
      {P('M17 37c-3 0-5-2-5-5 0-6 4-7 4-13a10 10 0 0 1 20 0c0 7-5 8-5 13 0 4-3 6-6 6')}
      {P('M21 19a5 5 0 0 1 10 0c0 3-3 4-3 7')}
      {P('M40 14c2 3 2 8 0 11M44 11c3 5 3 12 0 17')}
    </>
  ),
  // the building meeting — how the shelf is run
  'meeting-murad': (
    <>
      <circle cx="14" cy="24" r="8" />
      <circle cx="14" cy="24" r="3" />
      {P('M22 24h20M36 24v6M41 24v5')}
    </>
  ),
  'meeting-need': (
    <>
      {P('M6 24h36c0 9-8 15-18 15S6 33 6 24z')}
      {P('M18 39l-2 4h16l-2-4')}
      {P('M24 19c-5-3-7-5.5-7-8.5a3.5 3.5 0 0 1 7-.8 3.5 3.5 0 0 1 7 .8c0 3-2 5.5-7 8.5z')}
    </>
  ),
  'meeting-peace': (
    <>
      {P('M10 26c4 1 8 0 11-3 1 5 5 9 11 10l6-5c-2 0-4-1-5-3l4-4-6 1c-1-5-5-9-10-10 1 4 0 7-3 9-3-2-6-2-8 0z')}
      <circle cx="35" cy="20" r=".9" />
      {P('M30 33c2 3 4 6 9 7M33 37l-3 1M36 39l-2 2')}
    </>
  ),
  'meeting-rule': (
    <>
      <rect x="8" y="14" width="18" height="18" rx="3" transform="rotate(-12 17 23)" />
      <circle cx="13" cy="19" r="1.2" />
      <circle cx="17" cy="23" r="1.2" />
      <circle cx="21" cy="27" r="1.2" />
      <rect x="25" y="20" width="16" height="16" rx="3" transform="rotate(10 33 28)" />
      <circle cx="30" cy="24" r="1.1" />
      <circle cx="36" cy="32" r="1.1" />
    </>
  ),
  'meeting-volunteer': (
    <>
      {P('M4 18h40M4 30h40M8 18v24M40 18v24')}
      <rect x="12" y="10" width="8" height="8" />
      <rect x="24" y="22" width="10" height="8" />
      {P('M14 30v-5h5v5')}
      {P('M30 42v-6l4-2 4 2v6')}
    </>
  ),
  'meeting-vote': (
    <>
      {P('M8 24h32v18H8z')}
      {P('M18 28h12')}
      {P('M16 24l4-16h14l-4 16')}
      {P('M22 14h8M21 18h8')}
    </>
  ),
}

/** The illustration for one choice; a quill for a choice that has none yet. */
export function ChoiceArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" className="ms-choice-art" aria-hidden="true" focusable="false">
      {art[id] ?? (
        <>
          {P('M38 6C26 8 16 18 12 32l-2 8 6-5c12-4 20-14 22-29z')}
          {P('M12 32l16-16')}
        </>
      )}
    </svg>
  )
}
