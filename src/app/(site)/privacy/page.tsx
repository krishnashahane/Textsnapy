import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/meta'
import { creator, site } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description:
    'How TextSnapy handles data: your text stays in your browser, no accounts, optional cookieless analytics and how Google AdSense advertising uses cookies.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <p className="lede">
        Short version: TextSnapy does not ask who you are, and the text you type is processed in your browser, not on our servers.
      </p>
      <p>
        This policy explains what information is involved when you use TextSnapy (the “site”, “we”, “us”). If anything is unclear,
        contact <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>Who we are</h2>
      <p>
        TextSnapy (www.textsnapy.com) is an independent website created and run by {creator.name}, who is responsible for the
        processing described here. You can reach us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>1. Content you create</h2>
      <p>
        Text, focal words and settings you enter in the editor are used by JavaScript running in your browser to draw frames and
        encode your video. They are not transmitted to us or to any third party. Exported videos are created on your device and
        saved wherever you choose. The site has no upload feature, no user accounts and no server-side rendering of videos.
      </p>
      <p>
        <strong>Shareable links.</strong> If you click “Copy shareable link”, your text and settings are encoded into that URL.
        Anyone with the link can see them, and when the link is opened, it is requested from our host like any other page address
        (see section 3). Only share links you’re comfortable sharing.
      </p>

      <h2>2. Storage on your device</h2>
      <ul>
        <li>
          <strong>Local storage</strong> keeps your most recent design so it survives a refresh. It never leaves your device; you
          can clear it at any time through your browser settings.
        </li>
        <li>
          <strong>Session storage</strong> may hold a short referral label (for example “direct” or the referring website’s
          domain) for the current tab, used only if analytics are enabled.
        </li>
      </ul>
      <p>
        These are strictly functional and are not used to identify you. See the <Link href="/cookies">Cookie Policy</Link>.
      </p>

      <h2>3. Hosting and server logs</h2>
      <p>
        The site is hosted on Vercel. Like any web host, Vercel processes technical data needed to deliver pages – such as IP
        address, user agent, requested URL and timestamps – and may keep it in logs for security and reliability for a limited
        period. We don’t use these logs to profile visitors.
      </p>

      <h2>4. Analytics</h2>
      <p>
        We use Vercel Web Analytics and may use other privacy-focused, cookieless analytics (such as Umami or Plausible) to
        understand which pages and features are used. Page addresses are recorded without query strings, so the content of
        shareable links is never sent. If enabled, these record aggregated events such as page views, template selected, export
        completed, device type (mobile, tablet or desktop), referring website and approximate country derived from your IP address
        – which is not stored. They never receive the text you type. Analytics are skipped entirely if your browser sends a Do Not
        Track or Global Privacy Control signal.
      </p>

      <h2>5. Advertising and Google cookies</h2>
      <p>
        The site uses Google AdSense to display ads on its content pages: the homepage, templates, examples, FAQ, About page,
        guides and tool pages. The full editor page, contact page, legal pages and error pages do not load ads. Third-party
        vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s
        use of advertising cookies (including the DoubleClick cookie) enables it and its partners to serve ads to you based on
        your visits to this and other sites on the Internet, and to measure ads and prevent fraud. Ad requests sent by your
        browser to Google include information such as your IP address, browser type and the page you are viewing; they never
        include the text you type in the editor.
      </p>
      <p>
        You can learn more in{' '}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
          How Google uses information from sites or apps that use its services
        </a>{' '}
        and in{' '}
        <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">
          Google’s Privacy Policy
        </a>
        .
      </p>
      <h3 id="your-choices">Your choices</h3>
      <p>
        You can opt out of personalised advertising by visiting{' '}
        <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
          Google Ad Settings
        </a>{' '}
        (adssettings.google.com). If you opt out, you will still see ads, but they will not be based on your interests. You can
        also opt out of some third-party vendors’ use of cookies for personalised advertising at{' '}
        <a href="https://optout.aboutads.info" rel="noopener noreferrer" target="_blank">
          aboutads.info
        </a>{' '}
        or, in Europe,{' '}
        <a href="https://www.youronlinechoices.eu" rel="noopener noreferrer" target="_blank">
          youronlinechoices.eu
        </a>
        .
      </p>
      <p>
        Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent through Google’s consent
        message, a Google-certified consent management platform that supports the IAB Transparency and Consent Framework, before
        personalised ads or advertising cookies are used. You can change or withdraw your choice at any time using “Privacy &amp;
        cookie settings” in the footer: on pages with ads it re-opens the message, and elsewhere it takes you to the{' '}
        <Link href="/cookies#your-choices">Cookie Policy</Link>, which links to it. Blocking third-party cookies in your browser
        also prevents advertising cookies; the editor keeps working either way.
      </p>
      <p>
        We do not sell your personal information for money. Some US state laws, including California’s, may treat the use of
        advertising cookies for personalised ads as “selling” or “sharing” personal information. You can opt out of personalised
        ads with the links above, or email us and we will help.
      </p>

      <h2>6. Email</h2>
      <p>
        If you email us, we receive your email address and whatever you include in the message. We use it only to reply and keep
        the correspondence for as long as needed to deal with your request.
      </p>

      <h2>7. Children</h2>
      <p>
        The site is not directed at children under 13 (or the minimum age required in your country) and we do not knowingly
        collect personal information from them.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Depending on where you live – for example under the GDPR, UK GDPR, California law or India’s Digital Personal Data
        Protection Act – you may have rights to access, correct or delete personal data, or to object to certain processing.
        Because we don’t hold accounts or the content you create, there is usually very little data to act on, but we will respond
        to any request sent to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>9. Security</h2>
      <p>
        The site is served only over HTTPS with a Content Security Policy and other protective headers. No method of transmission
        or storage is perfectly secure, but keeping your content on your own device removes most of the risk.
      </p>

      <h2>10. International transfers and retention</h2>
      <p>
        Our hosting provider and Google may process technical data in countries other than your own, including the United States,
        under their own safeguards such as standard contractual clauses. We do not keep personal data ourselves except emails you
        send us, which we delete when they are no longer needed to answer you.
      </p>

      <h2>11. Changes</h2>
      <p>
        We’ll update this page if our practices change, and revise the date at the top. Significant changes will be noted on the
        site.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about this policy or requests about your data: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        Please put “Privacy” in the subject line. See also the <Link href="/cookies">Cookie Policy</Link> and{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  )
}
