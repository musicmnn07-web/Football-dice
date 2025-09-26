export function VideoSection() {
  return (
    <section id="video-promo" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Mira Cómo Funciona
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Descubre en menos de un minuto cómo nuestro bot puede transformar tu estrategia de juego.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video rounded-lg overflow-hidden border-2 border-accent/20 shadow-2xl bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Video de demostración"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
