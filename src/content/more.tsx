import Link from 'next/link'
import type { ReactNode } from 'react'

/*
 * Long-form sections appended to guide and tool pages. Kept separate from the page
 * definitions so each page's core copy stays easy to scan in guides.tsx / tools.tsx.
 */

type Section = { h: string; body: ReactNode }

export const GUIDE_MORE: Record<string, Section[]> = {
  'what-is-a-text-match-cut': [
    {
      h: 'Text match cut vs. other text effects',
      body: (
        <>
          <p>
            It helps to separate the match cut from effects it is often confused with. A <strong>typewriter reveal</strong> adds
            letters one at a time; the viewer waits for the sentence. A <strong>word-by-word caption</strong> swaps each word in
            sequence, so the viewer reads the whole line at speaking pace. A <strong>kinetic title</strong> moves the words
            themselves – sliding, bouncing, scaling. The text match cut is the reverse of all three: the important word never
            moves at all, and the motion lives entirely in the context around it.
          </p>
          <p>
            That difference matters when you plan a video. Reveals and captions carry information; the match cut carries emphasis.
            Use a caption when the viewer needs the full sentence, and save the match cut for the one word that the sentence
            exists to deliver.
          </p>
        </>
      ),
    },
    {
      h: 'Common mistakes',
      body: (
        <ul>
          <li>
            <strong>Picking a weak focal word.</strong> “Really”, “always” and “thing” carry no meaning on their own. If the word
            would make no sense printed alone on a poster, choose another.
          </li>
          <li>
            <strong>Cutting too fast for the style.</strong> Paper and typewriter looks need time to be read as documents. At 12
            cuts per second they turn into grey noise; 4–6 lets fragments register.
          </li>
          <li>
            <strong>Letting the word drift.</strong> In hand-built versions, a few pixels of misalignment between layers make the
            word jitter, which breaks the illusion. A generator that measures the word on every frame avoids this.
          </li>
          <li>
            <strong>Running it too long.</strong> Past about eight seconds the novelty wears off. Treat it as an opener or a
            chapter marker, then move on.
          </li>
        </ul>
      ),
    },
    {
      h: 'Accessibility',
      body: (
        <p>
          Rapid cuts and bright flashes can be uncomfortable for some viewers and, at high intensity, can trigger seizures in
          people with photosensitive epilepsy. Keep flash transitions for short clips, avoid large swings between very dark and
          very bright frames, and always repeat the key message in your post caption so it is available to screen readers and
          viewers who watch with motion reduced. TextSnapy’s template previews stay still when your device asks for reduced
          motion.
        </p>
      ),
    },
  ],
  'how-to-make-a-text-match-cut': [
    {
      h: 'A checklist before you post',
      body: (
        <ul>
          <li>Watch the export once with sound off – most viewers will. Does the word still land?</li>
          <li>Pause on a random frame. Is the focal word sharp, and are the background words readable enough to feel real?</li>
          <li>Check the edges of a 9:16 export: nothing important should sit in the bottom fifth or the right-hand strip.</li>
          <li>Make sure every word in the frame is yours to use – no real logos, mastheads or other people’s writing.</li>
          <li>Write a caption that repeats the focal word, so the post is searchable and accessible.</li>
        </ul>
      ),
    },
    {
      h: 'Troubleshooting exports',
      body: (
        <>
          <p>
            <strong>I got a WebM instead of an MP4.</strong> Your browser can’t encode H.264. Current Chrome, Edge and Safari can;
            some Firefox builds and older browsers can’t. YouTube accepts WebM, but Instagram and TikTok prefer MP4, so re-export
            from one of those browsers.
          </p>
          <p>
            <strong>The export is slow or stutters.</strong> Close other heavy tabs, drop to 720p or 30 fps, and keep the tab in
            the foreground. On older browsers that fall back to real-time recording, the export takes as long as the clip itself.
          </p>
          <p>
            <strong>A font looks different from the preview.</strong> Fonts load on first use. If you exported the instant you
            switched fonts, wait a second for the preview to update and export again.
          </p>
          <p>
            <strong>The word is cut off in vertical video.</strong> Reduce <em>Size</em> in the Type tab, use a condensed font
            such as Anton or Bebas Neue, or choose a shorter word.
          </p>
        </>
      ),
    },
    {
      h: 'Building a reusable look',
      body: (
        <p>
          Once you have settings you like, press <em>Copy shareable link</em> and keep the link in your notes. Opening it restores
          the style, colours, pacing and sound, so each new episode only needs a new line of text. Series that reuse one look
          become recognisable within a few posts, and that recognition is worth more than any single clever edit.
        </p>
      ),
    },
  ],
  'how-text-match-cuts-work': [
    {
      h: 'Fonts, and why the first frame can wait',
      body: (
        <p>
          The ten typefaces are open-licensed families bundled with the site at build time, so nothing is fetched from a font
          service while you work. To keep the first page load light, each font file downloads only the first time the canvas draws
          with it. That is why switching to a new font can take a moment the first time: the renderer draws once with a fallback,
          then again when the real font is ready. Exports always wait for every font to finish loading before the first frame is
          encoded.
        </p>
      ),
    },
    {
      h: 'Why a shared link reproduces the same video',
      body: (
        <>
          <p>
            A shareable link holds only what differs from the chosen style’s defaults – your text, focal word, colours, pacing and
            the random seed – encoded into the URL. Because every random choice comes from that seed, the person who opens the
            link sees exactly the frames you saw. Nothing is stored on a server: the link is the design.
          </p>
          <p>
            When a link is opened, its contents are checked before use. Unknown settings are ignored, numbers are clamped to their
            allowed ranges, colours must be valid hex values and text is length-limited, so a malformed or tampered link can’t
            break the editor.
          </p>
        </>
      ),
    },
    {
      h: 'Limits worth knowing',
      body: (
        <ul>
          <li>
            Clips run from 2 to 15 seconds at 2 to 15 cuts per second – the range where the effect still reads as a match cut.
          </li>
          <li>
            Output is 720p or 1080p at 30 or 60 fps. Higher resolutions add encoding time without visible benefit on phones.
          </li>
          <li>Long texts are trimmed to keep each frame legible; a paragraph or two is plenty to fill every cut.</li>
          <li>
            Rendering speed depends on your device’s video encoder, which is why the same clip exports faster on some machines.
          </li>
        </ul>
      ),
    },
  ],
  'text-match-cut-ideas': [
    {
      h: 'Ideas by platform',
      body: (
        <>
          <p>
            <strong>Instagram Reels</strong> rewards polish: Aesthetic, Luxury and Minimal styles look at home there, especially
            for product teasers and personal milestones. <strong>TikTok</strong> rewards energy and personality: Meme, Gaming and
            Social captions suit POV hooks and reactions. <strong>YouTube Shorts</strong> sits between the two and favours a clear
            topic: Documentary, Newspaper and Finance work well for explainers that point to a longer video.
          </p>
          <p>
            <strong>LinkedIn</strong> and presentations favour restraint – Minimal at 1:1 or 16:9, a slow pace and no sound,
            locking a single metric or the name of a project. A match cut in a slide deck makes a section title feel like an event
            without needing animation software.
          </p>
        </>
      ),
    },
    {
      h: 'Five formulas for the line itself',
      body: (
        <>
          <p>
            The focal word does the work, but the sentence around it decides what that word means. These patterns are reliable:
          </p>
          <ol>
            <li>
              <strong>The hidden fact:</strong> “Almost nobody knows the real reason the bridge collapsed.” Lock <em>reason</em>.
            </li>
            <li>
              <strong>The number:</strong> “It took 1,000 attempts before the first one worked.” Lock <em>1,000</em>.
            </li>
            <li>
              <strong>The contrast:</strong> “Everyone talks about talent. Nobody talks about boredom.” Lock <em>boredom</em>.
            </li>
            <li>
              <strong>The name:</strong> “This is the story of Aurora, and why it almost never launched.” Lock <em>Aurora</em>.
            </li>
            <li>
              <strong>The time:</strong> “It’s 3am and the deadline is in five hours.” Lock <em>3am</em>.
            </li>
          </ol>
        </>
      ),
    },
    {
      h: 'Fitting the cut into the rest of your video',
      body: (
        <p>
          A match cut works best when what follows pays it off. If you lock “witness”, the first shot after it should introduce
          the witness. If you lock a price, show what it buys. Plan the clip backwards from your first real shot, choose the word
          that shot answers, and keep the match cut to two to five seconds so the story starts while curiosity is still high.
          Ending the clip on the word alone – the <em>Finish on the word</em> option – gives you a clean cut point.
        </p>
      ),
    },
    {
      h: 'Knowing whether it works',
      body: (
        <p>
          Each platform’s analytics shows how many viewers stay past the first few seconds. Post two versions of the same video
          over different weeks – one opening on a plain title, one on a match cut – and compare how many viewers are still
          watching at the three-second mark. Change one thing at a time (the word, the pace or the style), so you know which
          change made the difference. Small samples are noisy, so judge a change over several posts rather than one, and keep the
          topic comparable between the versions you test.
        </p>
      ),
    },
  ],
  'reels-shorts-tiktok-workflow': [
    {
      h: 'Captions and accessibility',
      body: (
        <p>
          Each platform offers auto-generated captions for speech, but they can’t transcribe text that is already in the frame.
          Write the post caption by hand and include the focal word, so viewers who use screen readers or watch without sound get
          the same message. If you add on-screen text in the app, keep it outside the area where the match cut plays.
        </p>
      ),
    },
    {
      h: 'Safe zones in practice',
      body: (
        <p>
          Every app overlays its interface on your video: the caption and username along the bottom, like and share buttons down
          the right side, and sometimes a search bar along the top. The overlays move a little between app versions and devices,
          so rather than chasing exact pixel values, keep the focal word inside the central area – roughly the middle 60% of the
          width and away from the top and bottom fifths. TextSnapy centres the word by default, and the position sliders let you
          nudge it up if your caption tends to run long.
        </p>
      ),
    },
    {
      h: 'Batching a week of hooks',
      body: (
        <ol>
          <li>Write five to seven lines in a notes app – one per post you have planned.</li>
          <li>Build the look once and copy the shareable link.</li>
          <li>For each line, open the link, paste the new text, check the focal word and export.</li>
          <li>Name files by date and topic so they’re easy to find when you edit.</li>
        </ol>
      ),
    },
    {
      h: 'When an upload goes wrong',
      body: (
        <>
          <p>
            <strong>The video looks soft after uploading.</strong> Export at 1080p and upload over Wi-Fi; some apps reduce quality
            on mobile data. Fine text is the first thing compression blurs, so slightly larger focal words survive better.
          </p>
          <p>
            <strong>The app won’t accept the file.</strong> It is almost always a WebM. Re-export as MP4 from Chrome, Edge or
            Safari.
          </p>
          <p>
            <strong>The sound is out of sync.</strong> Export with cut sounds turned off and add audio inside the app, or line the
            clip up in your editor using the first cut as a marker.
          </p>
        </>
      ),
    },
  ],
}

export const TOOL_MORE: Record<string, Section[]> = {
  'text-match-cut-generator': [
    {
      h: 'Generator vs. building it by hand',
      body: (
        <p>
          In a timeline editor, a ten-second match cut at ten cuts per second means a hundred text layers, each positioned so one
          word overlaps the same spot. Change the font and every layer has to be realigned. Here the alignment is calculated, not
          placed: the word is measured, anchored and re-drawn identically on every frame, while the surrounding copy reflows to
          fit. That means you can try a new font, aspect ratio or pace in a second instead of an afternoon, which is the real
          advantage – you can explore until it looks right instead of settling for the first version that lines up.
        </p>
      ),
    },
    {
      h: 'Common problems and quick fixes',
      body: (
        <ul>
          <li>
            <strong>The background feels random.</strong> Paste a longer passage of your own writing; the generator fills each cut
            with your words before it reaches for filler copy.
          </li>
          <li>
            <strong>The word doesn’t stand out.</strong> Switch the highlight to <em>Outline box</em> or <em>Solid block</em>, or
            lower <em>Background text opacity</em> so the background recedes.
          </li>
          <li>
            <strong>It feels chaotic.</strong> Lower cuts per second and turn off the font mix, so every page shares one typeface.
          </li>
          <li>
            <strong>It feels flat.</strong> Add a little zoom and a punch or shake transition on the cut.
          </li>
        </ul>
      ),
    },
    {
      h: 'Who uses it',
      body: (
        <p>
          History and science channels use it to introduce a term before an explainer. Newsletter writers turn the week’s topic
          into a teaser. Small businesses lock a product name or a sale date. Teachers open a lesson with the key concept. The
          common thread is a single word that deserves a moment to itself – if your video has one, this effect gives it that
          moment.
        </p>
      ),
    },
  ],
  'kinetic-typography-generator': [
    {
      h: 'Choosing colours that move well',
      body: (
        <p>
          Motion exaggerates contrast. A focal colour that looks subtle on a still frame can disappear when the background changes
          eight times a second, so give the focal word the strongest contrast in the palette and keep the background colours close
          to one another. If background colour cycling is on, pick tones of similar brightness to avoid a flicker.
        </p>
      ),
    },
    {
      h: 'Planning a kinetic sequence',
      body: (
        <p>
          Before opening the editor, decide what the motion is for. A slow push-in builds tension and suits a reveal. A steady
          beat of hard cuts suits a list or a countdown. A shake on every cut suits gaming and sport, where energy matters more
          than readability. Write that intention down in a word – “tension”, “rhythm”, “energy” – and pick the transition, pace
          and zoom that serve it. Kinetic type looks deliberate when every movement has a reason, and random when it doesn’t.
        </p>
      ),
    },
    {
      h: 'Exporting for a larger edit',
      body: (
        <p>
          If the clip will sit inside a longer video, export it at the same frame rate as your main timeline (usually 30 fps) and
          with the cut sound off, so your music bed stays clean. Leave half a second of the held word at the end – the
          <em> Finish on the word</em> option does this – to give yourself a clean frame to cut from. For a 16:9 edit, export 16:9
          directly rather than cropping a vertical clip; the background reflows to fill the wider frame.
        </p>
      ),
    },
  ],
  'newspaper-text-effect': [
    {
      h: 'Common pitfalls',
      body: (
        <ul>
          <li>
            <strong>Too many cuts per second.</strong> Columns of small type need a moment to register as a page. Above eight cuts
            per second they blur into stripes and stop reading as a page.
          </li>
          <li>
            <strong>A focal word that is too long.</strong> Headline words are short. If yours runs past ten letters, consider a
            synonym, or lower the size so it doesn’t crowd the column edges in a vertical frame.
          </li>
          <li>
            <strong>Modern colours.</strong> Bright accents undercut the print feel. Off-white paper, near-black ink and one muted
            accent colour sit closer to real print.
          </li>
          <li>
            <strong>Borrowed mastheads.</strong> Never recreate the name or masthead of a real newspaper; the generic layout is
            what sells the effect.
          </li>
        </ul>
      ),
    },
    {
      h: 'Building a recurring segment',
      body: (
        <p>
          The newspaper look lends itself to a weekly format. A “story of the week” series can open every episode with the same
          layout and colours, changing only the headline word: “strike”, “merger”, “heatwave”. Save the look as a shareable link,
          keep it pinned in your notes, and each episode’s opener takes about a minute. Over a few weeks the consistent front page
          becomes part of your channel’s identity, the way a masthead does for a paper.
        </p>
      ),
    },
    {
      h: 'Writing copy that suits the columns',
      body: (
        <p>
          Newspaper layouts work best when the background reads like reporting: short declarative sentences, a date, a place, a
          number. Paste a paragraph written in that register – even a summary of your own video works well – and the columns will
          fill with copy that belongs. Keep the focal word to a noun or a name, the way a headline would, and set the case to
          upper case if you want a front-page feel.
        </p>
      ),
    },
    {
      h: 'A settings recipe',
      body: (
        <ul>
          <li>Layout: newspaper. Background: Paper for warm stock, or Film grain for a flatter print.</li>
          <li>Font: Playfair Display or Cormorant for the focal word, with the font mix on for varied column type.</li>
          <li>Pace: 5–7 cuts per second, 4–5 seconds long, a slight zoom.</li>
          <li>Highlight: Coloured text or Underline – a marker highlight looks too modern for print.</li>
          <li>Sound: Typewriter or Tick.</li>
        </ul>
      ),
    },
    {
      h: 'Where it fits best',
      body: (
        <p>
          The look suits commentary on current events, newsletter promotions, “this week in” recaps, history channels and
          myth-busting videos, where the idea of something being “in the papers” adds weight. It is less suited to playful or
          personal content, where the formality can feel cold – try Aesthetic or Social captions there instead.
        </p>
      ),
    },
  ],
  'documentary-text-effect': [
    {
      h: 'Sound and silence',
      body: (
        <p>
          Documentary openers are often quieter than you expect. The typewriter sound on each cut adds texture without demanding
          attention, and turning it off lets a low music drone or room tone carry the mood instead. Try ending the sequence with a
          beat of silence on the held word before your narration begins; the pause gives the word time to land and makes the first
          spoken line feel like an answer.
        </p>
      ),
    },
    {
      h: 'Length and placement',
      body: (
        <p>
          Three to five seconds is enough for a cold open; anything longer starts to feel like a title sequence rather than a
          hook. In a long-form video, place the effect before your channel intro, not after it, so the first thing a new viewer
          sees is the subject rather than your logo. Reuse it sparingly afterwards – once per chapter is plenty.
        </p>
      ),
    },
    {
      h: 'Typefaces that read as archival',
      body: (
        <p>
          The typeface carries much of the period feel. Special Elite imitates a worn typewriter ribbon and suits letters, case
          files and mid-century records. IBM Plex Mono is cleaner and reads as a modern report or terminal printout. Cormorant and
          Playfair Display suggest printed books and older newspapers. Choose Cormorant for the font and keep <em>Mix fonts</em>{' '}
          on: the locked word stays in the serif while typewriter faces appear in the lines around it.
        </p>
      ),
    },
    {
      h: 'Why it feels like evidence',
      body: (
        <p>
          Documentary editors have long used close-ups of letters, ledgers and archive pages to make a story feel sourced. The
          viewer does not read the whole page; they catch fragments – a date, a signature, a place name – and infer that the
          record exists. The documentary style recreates that feeling: typewritten text on aged paper, slow cuts long enough to
          catch a phrase, and one word that stays put as if the camera keeps returning to it in every file.
        </p>
      ),
    },
    {
      h: 'A shot list for a cold open',
      body: (
        <ol>
          <li>Two to four seconds of the match cut, locked on the subject’s name or the key object.</li>
          <li>Finish on the word alone, with the sound fading.</li>
          <li>Cut to your first real footage or a narrator on camera, answering the question the word raised.</li>
          <li>Reuse the same look, with a new word, at each chapter break.</li>
        </ol>
      ),
    },
    {
      h: 'Responsible use',
      body: (
        <p>
          Because the style imitates documents, it is important not to present invented pages as real evidence. Use your own
          writing or public-domain text in the background, avoid copying the letterhead or seal of a real organisation, and if a
          video is about real events, make clear in the narration or caption which documents are genuine. The effect adds
          atmosphere; it should never stand in for a source.
        </p>
      ),
    },
    {
      h: 'Variations to try',
      body: (
        <p>
          For a colder, investigative tone, switch to the Mystery style, increase the blur and drop the pace to four cuts per
          second. For a warmer, biographical tone, keep the paper background but use Cormorant with the Coloured text highlight.
          For a 16:9 long-form video, set the aspect before writing the copy so the lines are long enough to fill the width.
        </p>
      ),
    },
  ],
  'text-effect-for-reels': [
    {
      h: 'Common mistakes on Reels',
      body: (
        <ul>
          <li>Placing the focal word low in the frame, where the caption and username cover it.</li>
          <li>Using a sentence so long that the background becomes unreadable mush at small sizes.</li>
          <li>Baking a commercial song into the file instead of adding licensed audio in the app.</li>
          <li>Exporting a WebM, which Instagram may reject or re-encode poorly – export MP4 from Chrome, Edge or Safari.</li>
          <li>Changing the look every post, which stops regular viewers from recognising your series at a glance.</li>
        </ul>
      ),
    },
    {
      h: 'Recommended starting points',
      body: (
        <p>
          For lifestyle and personal content, Aesthetic and Social captions feel native to the feed. For business and education,
          Minimal and Finance keep the message calm and credible. For entertainment and commentary, Meme and Breaking news add
          energy. Whichever you choose, export at 9:16 and 1080p, keep the clip under six seconds, and choose a cut rate you can
          still follow when the video is muted.
        </p>
      ),
    },
    {
      h: 'What makes a Reel hook work',
      body: (
        <p>
          Reels autoplay on a feed where the next video is one swipe away, so the first second decides whether a viewer stays. A
          text match cut works there because it asks nothing of the viewer: there is no sentence to read, only a word that refuses
          to move while everything else does. Pair it with a caption that finishes the thought, and the viewer has a reason to
          watch the next shot.
        </p>
      ),
    },
    {
      h: 'Sound on, sound off',
      body: (
        <p>
          Many Reels are watched muted, so the effect has to land without audio. Check yours with the sound off before posting. If
          you plan to add a trending track from Instagram’s library, export with the cut sound turned off so the two don’t clash,
          and choose a cut rate that roughly matches the track’s beat – two cuts per beat works well for most pop tempos.
        </p>
      ),
    },
    {
      h: 'Making it part of a series',
      body: (
        <p>
          Accounts that post regularly benefit from a consistent opener. Build one look, save it as a shareable link and reuse it
          for every post in a series, changing only the line of text. After a few posts, regular viewers recognise the format
          before they have read the word, which is exactly the kind of familiarity that earns a follow.
        </p>
      ),
    },
    {
      h: 'Cover image tip',
      body: (
        <p>
          Instagram lets you pick a frame as the Reel cover for your profile grid. Choose the final held frame – the focal word on
          its own – so your grid shows a clean, readable title instead of a busy mid-cut frame.
        </p>
      ),
    },
  ],
  'text-effect-for-shorts': [
    {
      h: 'Pacing for the Shorts feed',
      body: (
        <p>
          Shorts viewers often arrive mid-scroll with the sound on, so the cut sound does more work here than on other platforms.
          A tick or click on each cut makes the rhythm audible and tells the viewer something is happening before they have read a
          word. Keep the pace between six and nine cuts per second for most topics: fast enough to feel lively, slow enough that a
          viewer catches one or two background phrases and gets a sense of the topic. Reserve ten or more cuts per second for
          gaming, sport and countdowns, where urgency is the point.
        </p>
      ),
    },
    {
      h: 'A worked example',
      body: (
        <p>
          Suppose your long video explains why a city’s trams were removed in the 1950s. The Short opens on “Every city once had
          trams – then they vanished almost overnight,” with <em>trams</em> locked in the Documentary style at five cuts per
          second. After three seconds the clip finishes on the word alone, and the Short cuts to archive footage and a single line
          of narration: “Here’s who decided that.” The title repeats the word – “Why every city lost its trams” – and the
          description links to the full video. The match cut does one job: it names the subject in a way nobody scrolls past.
        </p>
      ),
    },
    {
      h: 'Why match cuts suit Shorts',
      body: (
        <p>
          Shorts are watched in a vertical feed alongside everything else on YouTube, and viewers arrive with less context than on
          a channel page. A match cut gives them the topic in a single word before the first line of narration. It also loops
          cleanly: if the clip ends on the held word and the video starts on the same word, the loop point is almost invisible,
          which encourages a second watch.
        </p>
      ),
    },
    {
      h: 'Turning a long video into a Short',
      body: (
        <ol>
          <li>Pick the single strongest claim from your long-form video.</li>
          <li>Write it as one sentence and lock its key word in TextSnapy.</li>
          <li>Export 9:16 at 1080p, three to four seconds, finishing on the word.</li>
          <li>Follow it with the 20–40 seconds of the long video that support the claim.</li>
          <li>Link the full video from the Short so curious viewers can continue.</li>
        </ol>
      ),
    },
    {
      h: 'Titles, descriptions and search',
      body: (
        <p>
          YouTube can’t read text inside your video reliably, so put the focal word in the Short’s title and first line of the
          description as well. It helps search, it helps viewers using screen readers, and it reinforces the message for anyone
          who scrolls past before the clip ends.
        </p>
      ),
    },
    {
      h: 'Exporting for Shorts and long-form at once',
      body: (
        <p>
          Because the anchor point stays fixed relative to the frame, you can export the same design twice – once at 9:16 for the
          Short and once at 16:9 for the intro of the full video – and both will keep the word in the same relative position. That
          visual link between the two formats helps viewers connect the Short with the video it promotes.
        </p>
      ),
    },
  ],
  'text-animation-generator': [
    {
      h: 'Common questions about formats',
      body: (
        <p>
          Exports are standard video files – MP4 with H.264 where your browser supports it, WebM otherwise – so they open in every
          editing app and upload to every major platform. There is no transparent-background export: the background is part of the
          effect. If you need the animation over your own footage, export it full-frame and use a blend mode such as Screen or
          Multiply in your editor with a dark or light background style.
        </p>
      ),
    },
    {
      h: 'Getting a smooth result',
      body: (
        <p>
          Smoothness comes from consistency. Keep the focal word’s font and size fixed, choose one transition rather than
          switching between several, and let the zoom move slowly – a gentle push-in feels cinematic, while a fast zoom draws
          attention away from the word. If you export at 60 fps, the zoom and punch transitions look noticeably smoother on phones
          with high-refresh screens; at 30 fps the file is smaller and the hard cuts look identical.
        </p>
      ),
    },
    {
      h: 'Animation styles, compared',
      body: (
        <ul>
          <li>
            <strong>Hard cut:</strong> instant change. Clean and readable; best for serious or informational content.
          </li>
          <li>
            <strong>Flash:</strong> a brief bright frame between pages. Energetic, but use sparingly for viewer comfort.
          </li>
          <li>
            <strong>Punch:</strong> a quick scale bump on each cut. Adds impact without moving the word off its anchor.
          </li>
          <li>
            <strong>Shake:</strong> a small jolt of the whole frame. Suits gaming, sport and memes.
          </li>
          <li>
            <strong>Dip:</strong> the page fades towards the background colour while the word stays solid. Calmer; good for luxury
            and drama.
          </li>
        </ul>
      ),
    },
    {
      h: 'From animation to finished post',
      body: (
        <p>
          A text animation is rarely the whole video. Think of it as the title card: export it, drop it at the start of your edit,
          and let the rest of the video deliver what the word promised. If you create on a phone, the <em>Share video</em> button
          after export sends the file straight to your editing or posting app without a trip through your downloads folder.
        </p>
      ),
    },
    {
      h: 'Who it’s for',
      body: (
        <p>
          Creators without motion-graphics software, marketers who need a quick branded opener, teachers who want a lesson title
          that holds attention, and editors who would rather not hand-align a hundred text layers. Everything runs in the browser,
          so it works on a school laptop or a locked-down work machine where installing software isn’t an option.
        </p>
      ),
    },
  ],
}

/** Extra reading on /examples, below the gallery. */
export const EXAMPLES_MORE: Section[] = [
  {
    h: 'How to read these examples',
    body: (
      <>
        <p>
          Each example pairs a plain caption with the same sentence as a match cut, so you can see what the effect adds. The
          sentence is identical in both; only the treatment changes. Notice where your eye goes in the “after” version – almost
          always straight to the locked word, even before you have read anything else on the page.
        </p>
        <p>
          The notes beside each example explain the one or two decisions that matter most: why that pace, why that typeface, why
          that word. Those choices transfer. The history hook’s slow pace works for any subject that wants to feel researched; the
          match-day graphic’s fast shake works for anything that wants to feel live.
        </p>
      </>
    ),
  },
  {
    h: 'Adapting an example to your own content',
    body: (
      <ol>
        <li>
          Press <em>Remix this example</em> to open it in the editor with every setting intact.
        </li>
        <li>Replace the sentence with your own line, keeping roughly the same length so the layout still breathes.</li>
        <li>Lock your own focal word – tap it in the sentence, or shift-click for a short phrase.</li>
        <li>Change one thing at a time: colours first, then font, then pace. Preview after each change.</li>
        <li>Export, then copy the shareable link so you can return to the same look for your next post.</li>
      </ol>
    ),
  },
  {
    h: 'Choosing the right example to start from',
    body: (
      <>
        <p>
          Start from the example whose <em>tone</em> matches yours, not its topic. A finance creator talking about a scam may get
          more from the true-crime cold open than from the money tip; a calm product launch may suit the study-with-me opener
          better than the patch-notes reveal. The template behind each example is listed under its title, and you can switch
          templates in the editor without losing your text.
        </p>
        <p>
          If none of these feel right, the <Link href="/templates">templates page</Link> shows all fifteen styles in motion, and
          the <Link href="/guides/text-match-cut-ideas">ideas guide</Link> lists twelve more situations where the effect earns its
          place, each with a recommended starting style.
        </p>
      </>
    ),
  },
  {
    h: 'What the previews show',
    body: (
      <p>
        The animated previews on this page are drawn live in your browser by the same engine the editor uses, at a smaller size.
        They play while they are on screen and pause when you scroll away, or entirely if your device asks for reduced motion. The
        exported video will match the preview frame for frame, at full resolution.
      </p>
    ),
  },
]

/** Extra homepage section: practical advice that gives first-time visitors real substance. */
export const HOME_TIPS: { h: string; p: ReactNode }[] = [
  {
    h: 'Choose a word that works alone',
    p: 'If the word would make sense printed on its own on a poster – a name, a number, a strong noun – it will hold a match cut. Filler words like “really” or “thing” won’t.',
  },
  {
    h: 'Match the pace to the mood',
    p: 'Four to six cuts per second reads as serious and lets fragments of text register. Seven to nine feels energetic. Ten or more turns the background into texture.',
  },
  {
    h: 'Keep it short',
    p: 'Three to six seconds is enough for almost every hook. Finish on the word alone, then cut straight to your first real shot while curiosity is high.',
  },
  {
    h: 'Repeat the word in your caption',
    p: 'Viewers watching muted and people using screen readers rely on your caption. Putting the focal word there also helps people find the post in search.',
  },
]
