/**
 * Campus Rental Finder - Review Form Component
 * 
 * 👻 Designed by Freddy (Ghost) Mbithi
 * ⭐ Let students share their honest experiences
 * 
 * @author Fredrick "Freddy" Mbithi
 * @github https://github.com/FredrickMbithi
 */

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface ReviewFormProps {
  propertyId: number;
  onSubmit: (review: any) => void;
  onCancel: () => void;
}

export const ReviewForm = ({ propertyId, onSubmit, onCancel }: ReviewFormProps) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // 🔥 Ghost's real review submission - direct to Django!
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast({
        title: "❌ Login Required",
        description: "Please login to leave a review",
        variant: "destructive",
      });
      return;
    }

    if (rating === 0) {
      toast({
        title: "❌ Rating Required",
        description: "Please select a star rating",
        variant: "destructive",
      });
      return;
    }

    if (!comment.trim()) {
      toast({
        title: "❌ Comment Required",
        description: "Please write your review",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const reviewData = await api.addReview(propertyId, {
        rating,
        comment: comment.trim(),
      });

      toast({
        title: "✅ Review Posted!",
        description: "Thanks for sharing your experience!",
      });

      onSubmit(reviewData);

      // Reset form
      setRating(0);
      setComment("");
    } catch (error: any) {
      console.error('Review submission error:', error);
      toast({
        title: "❌ Failed to Post Review",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-muted/50 rounded-lg border">
      <h3 className="font-semibold text-lg">Write a Review</h3>
      
      {user && (
        <p className="text-sm text-muted-foreground">
          Posting as <strong>{user.first_name || user.username}</strong>
        </p>
      )}

      <div className="space-y-2">
        <Label>Rating</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="focus:outline-none transition-transform hover:scale-110"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
            >
              <Star
                className={`h-8 w-8 ${
                  star <= (hoveredRating || rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p className="text-sm text-muted-foreground">
            You rated: {rating} star{rating !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="comment">Your Review</Label>
        <Textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this property..."
          rows={4}
          required
        />
        <p className="text-xs text-muted-foreground">
          {comment.length}/500 characters
        </p>
      </div>

      <div className="flex gap-2 justify-end">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="bg-primary hover:bg-primary/90"
          disabled={rating === 0 || !comment.trim() || isSubmitting || !isAuthenticated}
        >
          {isSubmitting ? "Posting..." : "Submit Review"}
        </Button>
      </div>
    </form>
  );
};
