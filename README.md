# Method Line

Turn a short methods paragraph into a graph of named models, benchmark datasets and evaluation measures.

[Open Method Line](https://winterlabs.srv1165436.hstgr.cloud/method-line/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/method-line/watch.html) · [Read the project notes](projects/method-line/README.md)

[![Method Line film poster](projects/method-line/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/method-line/watch.html)

Built for [IE4ML 2027](https://nfdi4ds.github.io/nslp-sdp-2027/docs/ie4ml_shared_task.html). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/method-line/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/method-line/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py method-line
```

To test the hosted app and film playback, run `python test/flows.py method-line --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/method-line/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/projects/method-line/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/motion/method-line) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/method-line.mp4). The film’s SHA-256 digest is `60c69b9fa64f9459e0c864732bfb1a21976240db2fd8d2f12785d7d5c1477da8`.
