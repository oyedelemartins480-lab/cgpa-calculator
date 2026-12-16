<p align="center"><img src="assets/banner.svg" alt="cgpa-calculator" width="100%"></p>

[![CI](https://github.com/oyedelemartins480-lab/cgpa-calculator/actions/workflows/ci.yml/badge.svg)](https://github.com/oyedelemartins480-lab/cgpa-calculator/actions/workflows/ci.yml) ![HTML CSS JS](https://img.shields.io/badge/HTML%20CSS%20JS-fbbf24?style=flat&labelColor=0e131b) ![works offline](https://img.shields.io/badge/works%20offline-fbbf24?style=flat&labelColor=0e131b) ![no sign-up](https://img.shields.io/badge/no%20sign--up-fbbf24?style=flat&labelColor=0e131b) [![MIT](https://img.shields.io/badge/licence-MIT-8b98a9?style=flat)](LICENSE)

Two questions every Nigerian student asks after results come out: *what is my CGPA now?* and *can I still make a 4.50?* This answers both on one page.

<p align="center"><img src="assets/screenshot.png" alt="The calculator on a laptop: CGPA and class on the left, courses on the right" width="100%"></p>
<p align="center"><img src="assets/mobile.png" alt="The calculator on a phone in dark mode" width="280"></p>

## Use it

Download the repo and open `index.html`. There is no install, no account and no build step. After that it works with your data off.

Your courses are saved in your own browser. Nothing is sent anywhere.

## The scale

| Grade | Points | | CGPA | Class |
| --- | --- | --- | --- | --- |
| A | 5 | | 4.50 to 5.00 | First class |
| B | 4 | | 3.50 to 4.49 | Second class upper |
| C | 3 | | 2.40 to 3.49 | Second class lower |
| D | 2 | | 1.50 to 2.39 | Third class |
| E | 1 | | 1.00 to 1.49 | Pass |
| F | 0 | | | |

This is the common 5-point system. Some schools have dropped the E grade or set different limits, so check your handbook. The tables are at the top of [`cgpa.js`](cgpa.js) and take a minute to change.

## The maths

```
CGPA   = sum of (units × points) ÷ total units

needed = (target × all units − points so far) ÷ units left
```

**It cuts, it doesn't round.** 4.499 shows as 4.49, because showing 4.50 would tell you that you have a first class when you don't. The "you need" figure goes the other way and rounds up, so hitting it always gets you there.

## Files

```
cgpa.js       the maths, no page code
app.js        reads the form, updates the page
style.css     light and dark, phone first
test/         node --test
```

Keeping the maths on its own means the important part is tested without a browser.

## Licence

MIT. See [LICENSE](LICENSE).

---

Built by [Martins Oyedele](https://wmars.live) in Lagos, Nigeria.
