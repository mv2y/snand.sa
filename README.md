# Instagram 3-Character Username Checker

A responsible, slow-rate tool to check 3-character Instagram username availability via public profile pages.

## ⚠️ Important Disclaimers

- **This tool only CHECKS public profile pages** — it does NOT create accounts, bypass CAPTCHAs, use proxies, rotate IPs, or reserve names.
- **A 404 response does NOT guarantee availability** — the username may be banned, reserved, restricted, or otherwise unavailable for registration.
- **The ONLY authoritative way to verify availability** is to manually try changing your username in Instagram Settings → Accounts Center → Personal Details → Username.
- **Use responsibly** — respect Instagram's rate limits and Terms of Service. This tool enforces conservative delays (8-15s) and hourly limits (150/hr).

## Features

- **Smart candidate generation** prioritized by:
  1. Pronounceable CVC/VCV patterns (e.g., `zel`, `nox`, `vio`, `rae`)
  2. Arabic transliterations (e.g., `nur`, `sad`, `hub`, `amr`)
  3. English 3-letter words/abbreviations (e.g., `zen`, `kai`, `lux`, `neo`)
  4. Patterns with `_` and `.` per Instagram rules
- **Rate limiting**: Random 8-15s delay, max 150 requests/hour
- **Auto-pause on 429** (rate limit) with clear message
- **Resume capability** — saves state to JSON, never re-checks same username
- **CSV output** — `username,status,checked_at,http_code,notes`
- **Configurable** via `config.yaml` (charsets, word lists, limits)

## Installation

```bash
pip install -r requirements.txt
```

## Configuration

Edit `config.yaml` to customize:

- `charsets.vowels` / `charsets.consonants` — letters for pronounceable patterns
- `arabic_transliterations` — your Arabic 3-letter words in Latin script
- `english_words` — meaningful English 3-letter words
- `max_candidates_per_run` — max usernames to check per session (default 300)
- `delay_min_seconds` / `delay_max_seconds` — request delay range
- `max_requests_per_hour` — hourly request ceiling

## Usage

### First run (or new session)
```bash
python ig_username_checker.py --config config.yaml
```

### Resume from previous session
```bash
python ig_username_checker.py --config config.yaml --resume
```

### Dry run (generate candidates only, no network requests)
```bash
python ig_username_checker.py --config config.yaml --dry-run
```

## Output Files

| File | Description |
|------|-------------|
| `results.csv` | All check results: username, status, timestamp, HTTP code, notes |
| `checker_state.json` | Resume state: checked usernames, rate limit counters, progress |

## Status Codes

| Status | Meaning |
|--------|---------|
| `exists` | Profile exists (HTTP 200, not a login redirect) |
| `not_found` | HTTP 404 — **likely available but NOT guaranteed** |
| `inconclusive` | Redirect to login, timeout, connection error, unexpected code |
| `blocked` | HTTP 429 — rate limited, tool stops immediately |

## Verifying True Availability (Manual Step)

**This is the ONLY reliable method:**

1. Log into Instagram on web (instagram.com) or mobile app
2. Go to **Settings** → **Accounts Center** → **Personal Details** → **Username**
3. Try changing your username to the candidate (e.g., `@zel`)
4. If Instagram shows a **green checkmark** ✓ — it's truly available
5. If it says "Username not available" or similar — it's taken/reserved

> **Why?** Instagram reserves banned/terminated usernames, trademarks, system names, and restricts certain patterns. A 404 only means no *public profile* exists — not that you can register it.

## Example Output

```
🎯 LIKELY AVAILABLE (404 confirmed): 12
  @zel   @nox   @vio   @rae   @nur
  @sad   @hub   @kai   @lux   @neo
  @zen   @jax

⚠️  IMPORTANT WARNING
A 404 response does NOT guarantee the username is available for registration.
...
THE ONLY WAY TO VERIFY TRUE AVAILABILITY:
1. Log into your Instagram account...
2. Go to Settings → Accounts Center → Personal Details → Username
3. Try to change your username to the candidate...
```

## Safety Notes

- **No account creation**, no login, no CAPTCHA solving
- **No proxies**, no IP rotation
- **Single thread**, conservative delays
- **Stops immediately** on first 429
- **State saved** every 10 requests + on stop
- **Open source** — audit the code before running

## License

MIT — Use responsibly and at your own risk.