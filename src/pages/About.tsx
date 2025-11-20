import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About Mana Kalamkari
              </h1>
              <p className="text-lg text-muted-foreground">
                Preserving the ancient art of Kalamkari through authentic handcrafted clothing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&q=80"
                  alt="Kalamkari artisan at work"
                  className="rounded-lg shadow-[var(--shadow-medium)]"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
                <p className="text-muted-foreground">
                  Kalamkari is a traditional Indian textile art form that dates back over 3,000 years. 
                  The name "Kalamkari" derives from "kalam" (pen) and "kari" (work), literally meaning 
                  pen-work or drawing with a pen.
                </p>
                <p className="text-muted-foreground">
                  At Mana Kalamkari, we work directly with skilled artisans who have inherited this 
                  ancient craft through generations. Each piece is hand-painted or block-printed using 
                  natural dyes derived from plants, ensuring not only authentic artistry but also 
                  eco-friendly fashion.
                </p>
                <p className="text-muted-foreground">
                  Our mission is to bring this beautiful traditional art form to modern wardrobes, 
                  creating timeless pieces that celebrate Indian heritage while supporting the 
                  livelihoods of traditional artisans.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
