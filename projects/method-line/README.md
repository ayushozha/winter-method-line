# Method Line

Turn a short methods paragraph into a graph of named models, benchmark datasets and evaluation measures.

A sentence-scoped extractor links the first recognized model to named datasets and metrics. It distinguishes training cues from evaluation, deduplicates triples and exports the associated sentence as evidence. Vocabulary is deliberately small and multiple models in the same sentence can be misattributed. The synthetic demonstration is a partial extraction baseline that still needs conversion to the official GSAP-ERE schema.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[IE4ML 2027](https://nfdi4ds.github.io/nslp-sdp-2027/docs/ie4ml_shared_task.html)
