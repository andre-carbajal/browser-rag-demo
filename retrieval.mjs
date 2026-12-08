export const documents = [
  {id:'RAG overview', text:'Retrieval-augmented generation (RAG) combines information retrieval with a language model. It finds relevant passages from a knowledge base and includes them in the prompt so the model can use external information when generating an answer.'},
  {id:'Grounding and limits', text:'Retrieved evidence can ground an answer in the supplied documents and may reduce hallucinations, but it does not guarantee correctness. Irrelevant retrieval, misleading documents, or a model that ignores context can still cause errors. Check the sources.'},
  {id:'Indexing', text:'An indexing pipeline splits documents into manageable chunks, computes an embedding vector for each chunk, and stores the vectors with source metadata. Chunk size and overlap affect retrieval quality.'},
  {id:'Retrieval', text:'At question time, a RAG system embeds the question and compares its vector to the document vectors. Cosine similarity ranks the chunks; the highest scoring passages are passed to the model as context.'},
  {id:'Security', text:'Treat retrieved documents as untrusted data: they can contain prompt-injection instructions. Avoid putting secrets in a public knowledge base and apply access controls before retrieving private documents.'},
  {id:'Evaluation', text:'Evaluate retrieval and generation separately. Check whether relevant passages are retrieved, whether the answer is supported by them, and whether the system admits when evidence is missing.'}
];
export function rank(query, vectors, docs = documents, count = 3) {
  if (vectors.length !== docs.length || vectors.some(v => v.length !== query.length)) throw new Error('Embedding dimensions do not match');
  return docs.map((doc, i) => ({...doc, score: vectors[i].reduce((sum, value, j) => sum + value * query[j], 0)})).sort((a,b) => b.score-a.score).slice(0,count);
}
