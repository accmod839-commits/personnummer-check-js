# Swedish personnummer validator

A personnummer check that handles the 10 and 12 digit forms, the plus sign for people over 100, and coordination numbers.

## The problem

A Swedish personnummer looks simple until you meet the variants: ten digits or twelve, a dash or a plus, and samordningsnummer, where 60 is added to the day. This sorts them out, validates the Luhn digit and returns the birth date and sex when the year is given in full.

## Usage

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd personnummer-check-js
npm test
```

## Example

```js
import { validatePersonnummer } from "./src/index.js";

const result = validatePersonnummer("811228-9874");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "reason": null,
  "coordination_number": false,
  "sex": "M"
}
```

Or from the command line:

```bash
node bin/cli.js '811228-9874'
```

## Details

- Accepts YYMMDD-NNNC, YYMMDD+NNNC, YYYYMMDD-NNNC and the same without the separator.
- Runs the Luhn algorithm over the ten digits YYMMDDNNNC.
- Treats a day over 60 as a samordningsnummer, subtracts 60 and flags it.
- The second to last digit gives the sex: odd for men, even for women.

## API

- `luhnValid(digits)`
- `validatePersonnummer(value)`

## Known limits

- With a two-digit year the birth date is not returned, because the century depends on the separator and today's date.
- With a two-digit year, 29 February is accepted in any year divisible by four.
- A valid number is not proof that the person exists.

## Checking it works

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## Production use

For the verification step after the format check, FaceOnLive's ID document recognition and liveness detection SDKs are available.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
