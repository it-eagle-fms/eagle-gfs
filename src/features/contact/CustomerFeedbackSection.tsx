import { type FormEvent, useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Mail,
  MessageSquareQuote,
  Send,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Button, Card, Input, RevealBlock, Textarea } from '@/components/ui';
import { cn } from '@/utils/cn';
import {
  fetchPublicCustomerReviews,
  type PublicCustomerReview,
  submitCustomerFeedback,
} from '@/utils/feedbackDelivery';

function formatReviewDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Customer Feedback submission form paired side-by-side with live
 * Customer Reviews About Our Company and official Eagle GFS team replies.
 */
export function CustomerFeedbackSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [reviews, setReviews] = useState<PublicCustomerReview[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublicCustomerReviews()
      .then((list) => {
        if (!active) return;
        setReviews(list);
      })
      .finally(() => {
        if (active) setIsLoadingReviews(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError(null);
    setSubmittedEmail(null);
    setIsSubmitting(true);

    const customerEmail = email.trim();
    const result = await submitCustomerFeedback({
      name,
      company,
      email: customerEmail,
      rating,
      message,
    });
    setIsSubmitting(false);

    if (result.status === 'error') {
      setFormError(result.errorMessage ?? 'Unable to submit feedback right now.');
      return;
    }

    if (result.feedback) {
      const savedReview: PublicCustomerReview = {
        id: result.feedback.id,
        name: result.feedback.name,
        company: result.feedback.company || '',
        rating: result.feedback.rating,
        message: result.feedback.message,
        createdAt: result.feedback.createdAt,
        reply: result.feedback.reply ?? null,
      };
      setReviews((prev) => [
        savedReview,
        ...prev.filter((item) => item.id !== savedReview.id),
      ]);
    }

    setName('');
    setCompany('');
    setEmail('');
    setRating(5);
    setMessage('');
    setSubmittedEmail(customerEmail);
  };

  const activeStarValue = hoverRating ?? rating;
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      {/* Left Column: Customer Feedback Form */}
      <RevealBlock className="lg:col-span-6">
        <Card
          id="customer-feedback"
          padding="lg"
          className="h-full border-[#D4AF37]/45 shadow-[var(--eg-shadow-card)]"
        >
          <div className="mb-5 flex items-center gap-3 border-b border-[var(--border-default)] pb-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#182B49] text-[#F5E08E]">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-h4 text-[var(--text-heading)]">
                Share Your Feedback
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Our Admin team reviews every feedback submission and replies directly to your email.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Your Name"
                name="feedbackName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
              <Input
                label="Company / Property (Optional)"
                name="feedbackCompany"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Office, hotel, or plant"
              />
            </div>

            <Input
              label="Your Email Address"
              name="feedbackEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />

            {/* Interactive Star Rating */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
                Rate Your Experience
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const filled = starValue <= activeStarValue;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(null)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                      aria-pressed={rating === starValue}
                      className="cursor-pointer rounded-md p-1 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <Star
                        className={cn(
                          'h-6 w-6 transition-colors',
                          filled
                            ? 'fill-[#D4AF37] text-[#D4AF37]'
                            : 'text-slate-300 dark:text-slate-600',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold text-[#8A6811] dark:text-[#F5E08E]">
                  {rating} / 5
                </span>
              </div>
            </div>

            <Textarea
              label="Customer Feedback"
              name="feedbackMessage"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about our facility maintenance, AMC support, or commercial material supply..."
              rows={4}
              required
            />

            {formError && (
              <p
                role="alert"
                className="rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
              >
                {formError}
              </p>
            )}

            {submittedEmail && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-emerald-400/60 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                <span>
                  Thank you for sharing your feedback! Our Admin team has received it and will reply directly to{' '}
                  <strong className="font-bold">{submittedEmail}</strong>.
                </span>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
              rightIcon={<Send className="h-4 w-4" />}
            >
              {isSubmitting ? 'Submitting Feedback...' : 'Submit Customer Feedback'}
            </Button>
          </form>
        </Card>
      </RevealBlock>

      {/* Right Column: Customer Reviews About Our Company */}
      <RevealBlock className="lg:col-span-6" delay={0.1}>
        <Card
          id="customer-reviews"
          padding="lg"
          className="flex h-full flex-col border-[#D4AF37]/45 shadow-[var(--eg-shadow-card)]"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/50 bg-[#FFF8E7] text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                <Star className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-h4 text-[var(--text-heading)]">
                  Customer Reviews About Eagle GFS
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Verified client feedback and official responses from our Bengaluru team.
                </p>
              </div>
            </div>

            {averageRating && (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3 py-1 text-xs font-bold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" aria-hidden="true" />
                <span>{averageRating} / 5</span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  ({reviews.length})
                </span>
              </div>
            )}
          </div>

          {isLoadingReviews ? (
            <div className="flex flex-1 items-center justify-center py-12 text-xs font-medium text-[var(--text-muted)]">
              Loading customer reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[#D4AF37]/45 bg-[var(--bg-subtle)] px-6 py-12 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#182B49] text-[#F5E08E]">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="text-body font-bold text-[var(--text-heading)]">
                No Customer Reviews Displayed Yet
              </h4>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
                Share your experience using the form on the left. Approved customer reviews and official Eagle GFS team responses appear right here.
              </p>
            </div>
          ) : (
            <div className="max-h-[460px] space-y-4 overflow-y-auto pr-1">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4 transition-colors hover:border-[#D4AF37]/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[var(--text-heading)]">
                        {review.name}
                      </p>
                      {review.company && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                          <Building2 className="h-3 w-3 text-[#B8860B]" aria-hidden="true" />
                          <span>{review.company}</span>
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <div
                        className="inline-flex items-center gap-0.5"
                        aria-label={`Rated ${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={cn(
                              'h-3.5 w-3.5',
                              starIdx <= review.rating
                                ? 'fill-[#D4AF37] text-[#D4AF37]'
                                : 'text-slate-300 dark:text-slate-600',
                            )}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      {review.createdAt && (
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {formatReviewDate(review.createdAt)}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-body)] sm:text-[13px]">
                    &ldquo;{review.message}&rdquo;
                  </p>

                  {review.reply && (
                    <div className="mt-3 rounded-[var(--radius-md)] border border-[#D4AF37]/40 bg-[#FFFDF7] p-3 dark:bg-[#111E33]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Official Reply &middot; {review.reply.repliedBy}</span>
                        </span>
                        {review.reply.repliedAt && (
                          <span className="text-[10.5px] text-[var(--text-muted)]">
                            {formatReviewDate(review.reply.repliedAt)}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-heading)]">
                        {review.reply.text}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </Card>
      </RevealBlock>
    </div>
  );
}
