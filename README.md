# Byte Golf: swap the case of every ASCII letter

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/a18278389449-ui/makefun-byte-golf-case/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/a18278389449-ui/makefun-byte-golf-case/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

Swaps the case of every ASCII letter, line by line: uppercase letters become
lowercase and lowercase letters become uppercase. Digits, punctuation,
whitespace, and non-ASCII characters are left unchanged.

For example, `Hello, World! 123` becomes `hELLO, wORLD! 123`.

## Usage

Reads from standard input and writes to standard output:

```sh
printf 'Hello, World! 123\nAbC xYz\n' | node main.ts
```

Output:

```text
hELLO, wORLD! 123
aBc XyZ
```

If `/input` contains `.in` files, each one is transformed and written to the
corresponding `.out` file in `/output` instead.

The implementation is kept as short as possible (373 bytes) while preserving
the input exactly apart from the case of ASCII letters, including line
breaks, blank lines, and any missing trailing newline. For instance,
`Éé ß` stays `Éé ß`, since only ASCII letters are swapped.
