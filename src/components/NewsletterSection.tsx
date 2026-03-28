import { Send } from "lucide-react";

const NewsletterSection = () => (
  <section className="py-20 bg-card">
    <div className="container max-w-2xl text-center">
      <h2 className="text-3xl font-display text-foreground mb-4">Stay in the Loop</h2>
      <p className="text-muted-foreground font-body mb-8">
        Subscribe for exclusive deals, new arrivals, and travel inspiration.
      </p>
      <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-5 py-3 border border-border rounded-sm bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 font-body font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded-sm"
        >
          Subscribe <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  </section>
);

export default NewsletterSection;
