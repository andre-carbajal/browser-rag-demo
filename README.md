# Browser RAG demo

A small retrieval-augmented generation application with no server-side inference or API key. [Open the demo](https://andre-carbajal.github.io/browser-rag-demo/).

It embeds a six-passage sample knowledge base and a question using `Xenova/all-MiniLM-L6-v2`, ranks normalized vectors by dot product (cosine similarity), and sends the three highest-scoring passages to `onnx-community/Qwen2.5-0.5B-Instruct` to generate a response. Models run on the user's device with Transformers.js; the embedding model uses WebAssembly and the generator uses WebGPU. Sources are displayed separately for checking.

## Run locally

Serve this directory over HTTP (for example, `python3 -m http.server 8000`) and visit `http://localhost:8000`. Use a current browser and a device with WebGPU. The first run downloads models from Hugging Face and JavaScript from jsDelivr, so it requires an internet connection and significant bandwidth and memory. Model files may be cached by the browser. Questions and passages are processed locally, but third-party hosts receive ordinary network requests and IP addresses when loading assets. Do not enter secrets.

Run the retrieval self-check with `node test.mjs`.

## Deployment

The GitHub Actions workflow runs the self-check and deploys the static files to GitHub Pages on pushes to `main`. Enable Pages with GitHub Actions as its source in the repository settings. The public repository and GitHub Pages are available on GitHub Free, subject to [Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). No server-side model inference is billed to the repository owner, but visitors use their own compute and bandwidth.

## Limits

This is an educational demo, not a production system. It has a tiny fixed public corpus, no vector database, no authentication, and no evaluation suite. The small model may hallucinate or ignore the retrieved context; similarity scores do not prove relevance. Prompt injection remains possible. Use access controls, filtering, robust evaluation and appropriate safeguards before working with real or private data.
