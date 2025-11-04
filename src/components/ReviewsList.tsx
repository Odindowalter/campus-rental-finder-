/**
 * Campus Rental Finder - Reviews List Component
 * 
 * 👻 Crafted by Freddy (Ghost) Mbithi
 * 💬 Showcasing authentic student experiences
 * 
 * @author Fredrick "Freddy" Mbithi
 * @github https://github.com/FredrickMbithi
 */

import { useState } from "react";
import { Star, MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReviewForm } from "./ReviewForm";
import { ReviewItem } from "./ReviewItem";

interface Review {
  id: number;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewsListProps {
  propertyId: number;
  reviews: Review[];
  onAddReview: (review: any) => void;
}

export const ReviewsList = ({ propertyId, reviews, onAddReview }: ReviewsListProps) => {
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Calculate average rating
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  const handleSubmitReview = (review: any) => {
    onAddReview(review);
    setShowReviewForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Reviews Header with Average Rating */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold mb-2">
            Reviews {reviews.length > 0 && `(${reviews.length})`}
          </h3>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${
                      star <= Math.round(averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">
                ({reviews.length} review{reviews.length !== 1 ? "s" : ""})
              </span>
            </div>
          )}
        </div>

        {!showReviewForm && (
          <Button
            onClick={() => setShowReviewForm(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <MessageSquarePlus className="h-4 w-4 mr-2" />
            Write Review
          </Button>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <ReviewForm
          propertyId={propertyId}
          onSubmit={handleSubmitReview}
          onCancel={() => setShowReviewForm(false)}
        />
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 && !showReviewForm ? (
          <div className="text-center py-8 bg-muted/30 rounded-lg border border-dashed">
            <Star className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground font-medium mb-2">No reviews yet</p>
            <p className="text-sm text-muted-foreground mb-4">
              Be the first to share your experience with this property
            </p>
            <Button
              onClick={() => setShowReviewForm(true)}
              variant="outline"
            >
              Write First Review
            </Button>
          </div>
        ) : (
          reviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))
        )}
      </div>
    </div>
  );
};
