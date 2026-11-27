import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, Send, Star } from 'lucide-react';
import { PRODUCTS, STORE_INFO } from '../data/doceriaCatalog';

interface ReviewItem {
  id: string;
  authorName: string;
  favoriteItem: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [authorName, setAuthorName] = useState('');
  const [favoriteItem, setFavoriteItem] = useState(
    PRODUCTS[0]?.name ?? 'Vulcão de Ninho'
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data: { reviews?: ReviewItem[] }) => {
        if (active && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep empty list gracefully on error
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    return avg.toFixed(1).replace('.', ',');
  }, [reviews]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName,
          favoriteItem,
          rating,
          comment,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        review?: ReviewItem;
      };

      if (!res.ok || !data.review) {
        setSubmitError(
          data.error ?? 'Não foi possível enviar sua avaliação. Tente novamente.'
        );
        return;
      }

      setReviews((prev) => [data.review!, ...prev]);
      setAuthorName('');
      setComment('');
      setRating(5);
      setSubmitSuccess(true);
    } catch {
      setSubmitError('Erro de conexão ao publicar sua avaliação.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="avaliacoes"
      className="py-16 sm:py-20 bg-[#102B48] text-[#EEF7FE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#9FD2F7]/20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9FD2F7]">
              Avalie nosso trabalho
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FFFFFF] leading-tight [text-wrap:balance]">
              Opinião de quem já provou os doces da Mila
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#D6ECFC]">
              {averageRating ? (
                <>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Nota média ${averageRating} de 5 estrelas`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 text-[#F3D382] fill-[#F3D382]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-bold text-[#FFFFFF] tabular-nums">
                    {averageRating} / 5,0
                  </span>
                  <span aria-hidden="true" className="text-[#9FD2F7]/40">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {reviews.length}{' '}
                    {reviews.length === 1
                      ? 'avaliação publicada'
                      : 'avaliações publicadas'}
                  </span>
                </>
              ) : (
                <span className="text-[#9FD2F7]">
                  Ainda não há avaliações — deixe a primeira ao lado!
                </span>
              )}
            </div>
          </div>

          <a
            href={STORE_INFO.ifoodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#9FD2F7] hover:bg-[#FFFFFF] text-[#102B48] text-sm font-semibold transition-colors shrink-0 self-start lg:self-auto"
          >
            <Star className="w-4 h-4 text-[#8A4F32] fill-[#8A4F32]" aria-hidden="true" />
            <span>Avaliar no iFood</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Customer Reviews */}
          <div className="lg:col-span-7 space-y-4">
            {loading ? (
              <div className="bg-[#183A61] rounded-2xl p-6 text-sm text-[#D6ECFC]">
                Carregando avaliações...
              </div>
            ) : reviews.length === 0 ? (
              <div className="bg-[#183A61] border border-[#9FD2F7]/25 rounded-2xl p-8 text-center space-y-2">
                <Star className="w-7 h-7 text-[#F3D382] mx-auto" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  Nenhuma avaliação publicada ainda
                </h3>
                <p className="text-sm text-[#D6ECFC]/85 max-w-md mx-auto">
                  Já pediu na Doceria da Mila? Conte como foi no formulário ao
                  lado ou avalie diretamente pelo botão do iFood acima!
                </p>
              </div>
            ) : (
              reviews.slice(0, 6).map((rev) => (
                <article
                  key={rev.id}
                  className="bg-[#EEF7FE] text-[#102B48] rounded-2xl p-5 sm:p-6 border border-[#9FD2F7]/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-base text-[#102B48]">
                        {rev.authorName}
                      </h3>
                      <p className="text-xs font-medium text-[#1E6094]">
                        Pediu: {rev.favoriteItem}
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${rev.rating} de 5 estrelas`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= rev.rating
                              ? 'text-[#D4A44A] fill-[#D4A44A]'
                              : 'text-[#102B48]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#3D5A78] leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </article>
              ))
            )}
          </div>

          {/* Leave a Review Form */}
          <div className="lg:col-span-5 bg-[#FFFFFF] text-[#102B48] rounded-3xl p-6 sm:p-7 border border-[#9FD2F7] shadow-lg">
            <h3 className="font-display text-2xl font-bold text-[#102B48]">
              Avalie nosso trabalho
            </h3>
            <p className="mt-1 text-sm text-[#3D5A78]">
              Já provou os doces da Mila? Conte o que você achou!
            </p>

            <form onSubmit={handleSubmitReview} className="mt-5 space-y-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#1E6094] mb-2">
                  Sua nota
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Dar ${star} ${star === 1 ? 'estrela' : 'estrelas'}`}
                      className="p-1.5 rounded-lg hover:bg-[#D6ECFC] transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? 'text-[#D4A44A] fill-[#D4A44A]'
                            : 'text-[#102B48]/20'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-bold text-[#102B48] tabular-nums">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rev-name"
                  className="block text-sm font-semibold text-[#102B48] mb-1"
                >
                  Seu nome
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ex: Ana Paula"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm text-[#102B48] placeholder:text-[#3D5A78]/55 focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
                />
              </div>

              <div>
                <label
                  htmlFor="rev-product"
                  className="block text-sm font-semibold text-[#102B48] mb-1"
                >
                  Qual doce você provou?
                </label>
                <select
                  id="rev-product"
                  value={favoriteItem}
                  onChange={(e) => setFavoriteItem(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm font-medium text-[#102B48] focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="rev-comment"
                  className="block text-sm font-semibold text-[#102B48] mb-1"
                >
                  Seu comentário
                </label>
                <textarea
                  id="rev-comment"
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Conte como foi sua experiência..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm text-[#102B48] placeholder:text-[#3D5A78]/55 focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
                />
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="text-xs text-[#8A4F32] bg-[#FFF5F0] border border-[#E5B8A8] rounded-lg p-2.5"
                >
                  {submitError}
                </p>
              )}

              {submitSuccess && (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#156E48] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Avaliação publicada! Obrigado pelo carinho.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1E6094] hover:bg-[#102B48] disabled:opacity-60 text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
                <span>{submitting ? 'Publicando...' : 'Publicar avaliação'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
