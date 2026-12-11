# Your Dog's One-Line Yelp Review of Living With You

[![make.fun competition](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![make.fun rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/museshiro/dog-yelp-review-living-with-you/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![make.fun reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/museshiro/dog-yelp-review-living-with-you/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Bounty page: [Your Dog's One-Line Yelp Review of Living With You on make.fun](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A tiny dependency-free TypeScript program that writes a single Yelp-style
review of living with its owner, told from the dog's point of view. The
review lands in `/output/entry.txt` as UTF-8 text within the 1–199
character gate: a two-star verdict, one very specific sleeping arrangement,
and the reason this guest keeps rebooking anyway.

## The line

> ★★☆☆☆ She bought me a $90 orthopedic bed, then sleeps diagonally so I get the cold tile — would still rebook; she apologizes to my paws at 3 a.m.

## Run it

With Node 22 or newer (which strips TypeScript types natively):

```sh
node main.ts
cat /output/entry.txt
```

The program creates `/output` if needed and writes the line there with no
trailing newline. If `/output` is unavailable it also tries a relative
`output/entry.txt` fallback, and it always exits with code 0.

The line is 145 characters long (157 bytes in UTF-8, because the star
glyphs and the em dash are multi-byte), comfortably inside the gate. The
joke is built like a real review: the rating first, then the complaint
about the expensive bed she hogs by sleeping diagonally, and finally the
verdict — he would still rebook, because she apologizes to his paws at
3 a.m. That last detail is the whole household in one image: the dog is
annoyed, and completely staying.

## License

MIT — see [LICENSE](LICENSE).
