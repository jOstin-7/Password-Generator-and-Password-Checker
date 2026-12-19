// Text for the Password tips and FAQ modals (see ResourceDialog.tsx).
// Plain data so the wording can be edited without touching any markup.
// The FAQ answers describe how the generator and checker really behave
// (src/lib/generatePassword.ts and src/lib/checkPassword.ts), so keep them in step.

export type ResourceKey = 'tips' | 'faq'

export interface TipSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface FaqItem {
  question: string
  answer: string[]
}

export const TIPS = {
  title: 'Password tips',
  intro:
    'A few habits do most of the work of keeping your accounts safe. Start at the top and go as far as you have time for.',
  sections: [
    {
      heading: 'Make it long',
      paragraphs: [
        'Length is the biggest factor in how hard a password is to guess. Every extra character multiplies the work an attacker has to do, while swapping a letter for a symbol barely helps.',
      ],
      bullets: [
        'Aim for 16 characters or more for anything you do not have to memorize.',
        '12 is a sensible minimum when you must type the password by hand.',
        'The generator defaults to 16 and goes up to 64.',
      ],
    },
    {
      heading: 'Never reuse a password',
      paragraphs: [
        'When one site is breached, attackers try the leaked email and password on other popular sites. If you reused it, one leak becomes many break-ins. A unique password for each account keeps the damage to one place.',
      ],
    },
    {
      heading: 'Use a password manager',
      paragraphs: [
        'Nobody can remember dozens of long random passwords, and a manager means you do not have to. It creates, stores and fills them in for you, and it can refuse to fill them on look-alike phishing sites.',
        'Protect it with one strong master passphrase that you have never used anywhere else, and turn on two-factor authentication for the manager itself.',
      ],
    },
    {
      heading: 'Turn on two-factor authentication',
      paragraphs: [
        'A second step, such as a code from an authenticator app, a hardware security key or a passkey, stops most attacks even when your password has leaked. Prefer an app or security key over text-message codes where you have the choice, and turn it on first for email, banking and your password manager.',
      ],
    },
    {
      heading: 'Try a passphrase for the ones you must remember',
      paragraphs: [
        'A passphrase made of four or more random, unrelated words is long, easy to type and easier to remember than a jumble of symbols.',
      ],
      bullets: [
        'Pick the words at random (dice or a generator), not a quote, song lyric or phrase that means something to you.',
        'Add more words rather than more punctuation.',
      ],
    },
    {
      heading: 'Avoid what attackers try first',
      bullets: [
        'Names, birthdays, pets, teams and anything on your social media.',
        'Keyboard patterns such as qwerty or 1qaz2wsx, sequences such as 12345 or abcde, and repeated characters.',
        'Years, and a number or ! tacked on the end.',
        'Predictable swaps like p@ssw0rd. Cracking tools try these automatically, and so does the checker.',
        'Any password on the most-common list. You can browse it from the checker.',
      ],
    },
    {
      heading: 'Change passwords when it matters',
      paragraphs: [
        'There is no need to change a strong, unique password on a schedule. Do change it right away if the service reports a breach, if you think someone has seen it, if you shared it, or if you notice sign-ins you do not recognize. Change it anywhere else you used it, too.',
      ],
    },
    {
      heading: 'Watch for phishing',
      bullets: [
        'Type the address yourself or use a bookmark rather than following a link in an email or text.',
        'Check the domain carefully before you sign in.',
        'No real service will ask for your password by email, chat or phone.',
        'If a sign-in page looks wrong and your password manager will not fill it in, that is a warning sign.',
      ],
    },
    {
      heading: 'Share and recover safely',
      bullets: [
        'Do not send passwords by email or chat. Use your manager\u2019s sharing feature, or change the password afterwards.',
        'Keep your recovery email and phone number up to date, and protect that email account best of all.',
        'Treat security questions like extra passwords: answer them with random text kept in your manager, not the truth.',
      ],
    },
    {
      heading: 'Using PassForge well',
      bullets: [
        'Generator: keep all four character types selected, use 16 or more characters and copy the result straight into your manager.',
        'Keywords are optional and make the result a little easier to guess than a fully random one. Add length if you use them, and avoid personal details.',
        'Checker: do not enter a password you currently use into any online tool you do not trust. Test a similar one instead.',
        'Treat the score as a guide. A high score does not prove a password is safe, especially if you have used it before.',
      ],
    },
  ] satisfies TipSection[],
}

export const FAQ = {
  title: 'Frequently asked questions',
  intro: 'Quick answers about how PassForge works and how to get the most from it.',
  items: [
    {
      question: 'Is it safe to type my password into the checker?',
      answer: [
        'The check runs entirely in your browser. Nothing you type is sent to a server or saved. Even so, a good habit is not to enter a password you actively use into any online tool. Check a similar one instead, such as the same style with different characters.',
      ],
    },
    {
      question: 'Do you store or see the passwords I generate?',
      answer: [
        'No. Passwords are created on your device and are never sent to us. PassForge does not keep them either, so copy a password into your manager before you leave or refresh the page.',
      ],
    },
    {
      question: 'How does the generator create passwords?',
      answer: [
        'It uses your browser\u2019s built-in secure random number generator (crypto.getRandomValues), the same source used for cryptographic keys, and it avoids the small bias that a simple remainder calculation would introduce.',
        'It always includes at least one character from every type you have selected, fills the rest randomly from all of them and shuffles the result.',
      ],
    },
    {
      question: 'How long can a generated password be?',
      answer: [
        'From 8 to 64 characters, with 16 as the default. You must keep at least one character type selected.',
      ],
    },
    {
      question: 'What do keywords do, and do they weaken the password?',
      answer: [
        'Keywords are words you want included. They are inserted as unbroken blocks at random positions, with random capitalization when both upper and lower case are on. The rest of the password stays random.',
        'Because a known word is part of it, the result is somewhat easier to guess than a fully random password of the same length, so increase the length when you use them and avoid personal details such as names or birthdays.',
        'A keyword that will not fit is skipped. Room is always kept for one character of each selected type, so a long keyword needs a longer password.',
      ],
    },
    {
      question: 'How does the checker score a password?',
      answer: [
        'It looks for the cheapest way an attacker could build your password from familiar pieces: entries from the NCSC list of the most used passwords, repeated characters, sequences, keyboard patterns and years. Capitalization changes and common letter swaps such as @ for a or 0 for o are recognized too. Whatever is left is treated as random characters.',
        'That produces an entropy estimate in bits, which sets the rating from Very weak to Very strong. A password that appears on the common list is always rated Very weak.',
      ],
    },
    {
      question: 'What does the crack-time estimate mean?',
      answer: [
        'It assumes an attacker with a copy of the stolen password data who can try 10 billion guesses per second, and it counts the average time to find the password. It is a rough yardstick for comparing passwords, not a promise.',
        'Attacks against a live login page are far slower because sites limit attempts. The real figure also depends on how the service stores passwords.',
      ],
    },
    {
      question: 'Why is my long password rated weak?',
      answer: [
        'Length alone is not enough if the contents are predictable. A password built from common words, a keyboard pattern, a sequence or a year is cheap to guess however long it is. The notes under the strength meter tell you which part was flagged.',
      ],
    },
    {
      question: 'Why does the checklist say I meet every rule but the score is low?',
      answer: [
        'The checklist (12 characters, upper and lower case, a number, a symbol) is a quick guide, not a guarantee. A password like Password123! ticks every box and is still one of the first things attackers try. The strength estimate is the better measure.',
      ],
    },
    {
      question: 'Where does the common-passwords list come from?',
      answer: [
        'It is the NCSC (the UK\u2019s National Cyber Security Centre) list of the most used passwords, drawn from real data breaches. It holds about 98,000 entries, most common first, and is bundled with the site. You can search it from the checker with View most common passwords. Because it comes from real breaches, it contains some crude entries.',
      ],
    },
    {
      question: 'How long should my password be?',
      answer: [
        'For generated passwords, 16 characters or more. For a passphrase, at least four random words, and more for your password manager\u2019s master passphrase. Longer is better, but never reusing a password matters just as much.',
      ],
    },
    {
      question: 'Do I really need a password manager?',
      answer: [
        'It is the most practical way to use a different strong password on every site. Without one, people tend to reuse or simplify passwords. Many browsers and phones include a built-in manager if you do not want to install anything.',
      ],
    },
    {
      question: 'What is a passkey?',
      answer: [
        'A passkey is a way to sign in without typing a password. Your device proves it holds a secret key, usually after a fingerprint, face scan or PIN, and the site never receives anything that can be reused elsewhere. Where a service offers passkeys, they are a strong, phishing-resistant option.',
      ],
    },
    {
      question: 'What should I do if a password appears in a breach?',
      answer: [
        'Change it on that site straight away, and on every other account where you used it. Turn on two-factor authentication, and check the account for activity you do not recognize. A breach notification service, such as Have I Been Pwned, can tell you whether your email address has appeared in known breaches.',
      ],
    },
    {
      question: 'Where can I see the code or report a problem?',
      answer: [
        'PassForge is open source. Use the GitHub link in the header or footer to read the code, ask a question or open an issue.',
      ],
    },
  ] satisfies FaqItem[],
}
