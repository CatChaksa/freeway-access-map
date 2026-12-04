import { useState, useEffect } from 'react';

interface Reply {
  id: number;
  author: string;
  comment: string;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
  photoUrl?: string;
  replies: Reply[];
}

interface ReviewSectionProps {
  placeId: number;
}

function ReviewSection({ placeId }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [replyToId, setReplyToId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(`reviews_${placeId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      const fixed = parsed.map((r: any) => ({
           ...r,
          replies: r.replies || []
      }));
      setReviews(fixed);
    }
  }, [placeId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: Date.now(),
      author,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      replies: [],
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${placeId}`, JSON.stringify(updatedReviews));

    setAuthor('');
    setRating(5);
    setComment('');
  };

  const handleReply = (reviewId: number) => {
    if (!replyText.trim()) return;
    
    const updatedReviews = reviews.map((review) => {
      if (review.id === reviewId) {
        return {
          ...review,
          replies: [
            ...review.replies,
            { id: Date.now(), author: 'Гість', comment: replyText }
          ]
        };
      }
      return review;
    });

    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${placeId}`, JSON.stringify(updatedReviews));
    setReplyText('');
    setReplyToId(null);
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) 
    : '0.0';

  return (
    <section className="reviews-section">
      <h3>Відгуки та рейтинг</h3>
      
      <p className="rating-summary">
        <strong>Середній рейтинг: {averageRating} / 5</strong> 
        <span> (на основі {reviews.length} відгуків)</span>
      </p>

      <form onSubmit={handleSubmit} className="review-form">
        <h4>Залишити відгук</h4>
        
        <label>
          Ваше ім'я:
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required placeholder="Наприклад: Марія" />
        </label>
        
        <label>
          Оцінка:
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            <option value={5}>5 - Відмінно</option>
            <option value={4}>4 - Добре</option>
            <option value={3}>3 - Нормально</option>
            <option value={2}>2 - Погано</option>
            <option value={1}>1 - Жахливо</option>
          </select>
        </label>
        
        <label>
          Коментар:
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows={3} placeholder="Поділіться враженнями..." />
        </label>

        <label>
          Фото (необов'язково):
          <input type="file" accept="image/*" />
        </label>
        
        <button type="submit">Надіслати відгук</button>
      </form>

      <section className="reviews-list">
        <h4>Відгуки користувачів:</h4>
        {reviews.length === 0 ? (
          <p>Ще немає відгуків. Будьте першим!</p>
        ) : (
          reviews.map((review) => (
            <article key={review.id} className="review-item">
              <p className="review-header">
                <strong>{review.author}</strong>
                <span className="review-date">{review.date}</span>
              </p>
              <p className="review-rating">{'⭐'.repeat(review.rating)}</p>
              <p>{review.comment}</p>
              
              {review.replies && review.replies.length > 0 && (
                <section className="replies-list">
                  {review.replies.map((reply) => (
                    <p key={reply.id} className="reply-item">
                      <strong>{reply.author}:</strong> {reply.comment}
                    </p>
                  ))}
                </section>
              )}

              {replyToId === review.id ? (
                <p className="reply-form">
                  <input 
                    type="text" 
                    value={replyText} 
                    onChange={(e) => setReplyText(e.target.value)} 
                    placeholder="Ваша відповідь..." 
                  />
                  <button type="button" onClick={() => handleReply(review.id)}>Відповісти</button>
                  <button type="button" onClick={() => setReplyToId(null)}>Скасувати</button>
                </p>
              ) : (
                <button className="reply-btn" type="button" onClick={() => setReplyToId(review.id)}>
                  Відповісти
                </button>
              )}
            </article>
          ))
        )}
      </section>
    </section>
  );
}

export default ReviewSection;