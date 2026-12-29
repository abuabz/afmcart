import mongoose, { Schema } from "mongoose";

const NewsletterSubscriberSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
}, {
  timestamps: true,
  collection: "newsletter_subscribers",
});

export const NewsletterSubscriber = mongoose.models.NewsletterSubscriber ||
  mongoose.model("NewsletterSubscriber", NewsletterSubscriberSchema, "newsletter_subscribers");
