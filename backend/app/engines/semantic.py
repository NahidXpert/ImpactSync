from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class SemanticEngine:
    def __init__(self):
        self.model = None
        self.model_status = "TF-IDF fallback"
        try:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer("all-MiniLM-L6-v2")
            self.model_status = "all-MiniLM-L6-v2"
        except Exception:
            pass

    def score_pair(self, text_a, text_b):
        if self.model is not None:
            try:
                embeddings = self.model.encode([text_a, text_b], normalize_embeddings=True)
                score = float(embeddings[0] @ embeddings[1])
                return round(max(0.0, score) * 100.0, 2), self.model_status
            except Exception:
                pass
        vectorizer = TfidfVectorizer(stop_words="english")
        matrix = vectorizer.fit_transform([text_a, text_b])
        score = cosine_similarity(matrix[0:1], matrix[1:2])[0][0]
        return round(max(0.0, float(score)) * 100.0, 2), self.model_status
