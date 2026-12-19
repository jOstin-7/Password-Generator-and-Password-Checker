// Text for the Privacy policy and Terms of use modals (see LegalDialog.tsx).
// Plain data so the wording can be edited without touching any markup.

export type LegalKey = 'privacy' | 'terms'

export interface LegalSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface LegalDocument {
  title: string
  intro: string
  sections: LegalSection[]
}

export const LEGAL_UPDATED = 'December 19, 2026'

export const LEGAL: Record<LegalKey, LegalDocument> = {
  privacy: {
    title: 'Privacy policy',
    intro:
      'PassForge is built to be private. Everything happens in your browser, and we have no server that receives your passwords.',
    sections: [
      {
        heading: 'What stays on your device',
        paragraphs: [
          'Passwords you generate and passwords you type into the checker are processed entirely in your browser. They are not sent to us, to any server or to any third party, and they are not written to storage.',
          'The list of common passwords the checker compares against is bundled with the site and is loaded from the same place as the page itself. Checking a password does not make a network request.',
        ],
      },
      {
        heading: 'What we store',
        paragraphs: [
          'The only thing PassForge saves is your light/dark/system theme choice, kept in your browser\u2019s local storage under the key passforge-theme. It stays on your device, contains nothing personal and you can remove it at any time by choosing System or clearing your site data.',
        ],
      },
      {
        heading: 'What we do not do',
        bullets: [
          'No accounts, sign-ups or logins.',
          'No cookies set by PassForge.',
          'No analytics, advertising or tracking scripts.',
          'No collection, sale or sharing of personal information.',
        ],
      },
      {
        heading: 'Hosting and links',
        paragraphs: [
          'Like any website, the service that hosts PassForge may keep standard server logs (for example IP address, browser type and the time of a request) to deliver and secure the site. Those logs are handled under the host\u2019s own policy and never include the passwords you generate or check.',
          'The footer and header link to our source code on GitHub. If you follow that link, GitHub\u2019s privacy policy applies to your visit.',
        ],
      },
      {
        heading: 'Keeping your passwords safe',
        paragraphs: [
          'Browser extensions, shared computers and screen sharing can see what you type or generate. Avoid entering a password you currently use into any online tool, including this one, on a device you do not trust. If you want to test a real password, test a similar one instead.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'PassForge does not collect personal information from anyone, including children.',
        ],
      },
      {
        heading: 'Changes and questions',
        paragraphs: [
          'If this policy changes, the new version will appear here with an updated date. Because the project is open source, you can read exactly what the site does in the source code, and you can ask questions or report concerns by opening an issue on the GitHub repository.',
        ],
      },
    ],
  },

  terms: {
    title: 'Terms of use',
    intro:
      'By using PassForge you agree to these terms. If you do not agree, please do not use the site.',
    sections: [
      {
        heading: 'What PassForge is',
        paragraphs: [
          'PassForge is a free tool that generates random passwords and estimates how strong a password is. It is provided for general information and convenience.',
        ],
      },
      {
        heading: 'Strength results are estimates',
        paragraphs: [
          'The checker\u2019s score, entropy figure and crack-time estimate are approximations based on common patterns and a list of widely used passwords. A high score does not guarantee that a password is safe, and a low score does not mean it has been breached. Real-world risk also depends on how a service stores passwords, whether you reuse them and whether they have been exposed elsewhere.',
        ],
      },
      {
        heading: 'Your responsibilities',
        bullets: [
          'Use a different password for every account and keep them in a password manager.',
          'Turn on two-factor authentication wherever it is offered.',
          'Store generated passwords securely. PassForge does not save them, so a password you do not copy or record is gone when you leave the page.',
          'Do not enter a password you currently use into any online tool you do not fully trust.',
        ],
      },
      {
        heading: 'Acceptable use',
        paragraphs: [
          'You may use PassForge for lawful purposes only. Do not use the site, or its code, to attack or gain unauthorized access to any account or system, or to interfere with the site or the people hosting it.',
        ],
      },
      {
        heading: 'No warranty',
        paragraphs: [
          'PassForge is provided \u201Cas is\u201D and \u201Cas available\u201D, without warranties of any kind, express or implied, including fitness for a particular purpose, accuracy or uninterrupted availability. We do not promise that the site will be free of errors or that it will meet your security needs.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the fullest extent permitted by law, the creators and contributors of PassForge are not liable for any loss or damage, including lost data, unauthorized account access or any indirect or consequential loss, arising from your use of, or inability to use, the site or the passwords and ratings it provides. You use PassForge at your own risk.',
        ],
      },
      {
        heading: 'Open source and ownership',
        paragraphs: [
          'The PassForge source code is published on GitHub. The name and branding of the site are not a licence to present another service as PassForge. Use of the code itself is governed by the terms stated in the repository.',
        ],
      },
      {
        heading: 'Changes to these terms',
        paragraphs: [
          'We may update these terms from time to time. The version shown here, with its date, is the current one, and continuing to use the site after a change means you accept the updated terms.',
        ],
      },
    ],
  },
}
