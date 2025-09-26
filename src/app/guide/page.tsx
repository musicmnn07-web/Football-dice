import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function GuidePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <BookOpen className="w-12 h-12 text-accent" />
            </div>
          <CardTitle className="text-4xl font-headline">Guía de Usuario</CardTitle>
          <CardDescription>
            Tu manual oficial para dominar Redzone Rendezvous.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-headline">Para Empezar</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                ¡Bienvenido a Redzone Rendezvous! Tu primer paso es crear tu equipo y personalizar tu perfil de entrenador. Desde el menú principal, selecciona 'Mi Equipo' para elegir tu logo, colores y lista inicial de jugadores. ¡No te preocupes, puedes hacer cambios más tarde!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-headline">Entendiendo la Pantalla de Juego</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                La pantalla de juego muestra el down actual, la distancia, el marcador y el tiempo restante. Tu interfaz para llamar jugadas está en la parte inferior. Verás opciones para ofensiva, defensiva y equipos especiales. Tus tiradas de dados y habilidades especiales disponibles se muestran en el lado derecho.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-headline">Llamando una Jugada</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                En la ofensiva, elige entre jugadas de carrera, pase o truco. Cada jugada tiene un nivel de riesgo/recompensa. En la defensiva, necesitarás anticipar el movimiento de tu oponente. ¡Una predicción exitosa puede resultar en una pérdida de balón! Después de seleccionar una jugada, lanzarás los dados para determinar el resultado.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-headline">Uso de Dados y Habilidades Especiales</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Ganas tiradas de dados completando objetivos y ganando partidos. Úsalas para influir en el resultado de una jugada, como añadir yardas extra a una carrera o aumentar la probabilidad de un pase completado. Las habilidades especiales son acciones potentes de un solo uso que pueden cambiar el curso de un partido. ¡Úsalas sabiamente!
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-5">
              <AccordionTrigger className="text-lg font-headline">Ligas y Progresión</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Únete a una liga para competir contra otros jugadores en un formato de temporada. Ganar partidos te otorga puntos de experiencia (XP) para subir de nivel a tu equipo, desbloqueando nuevos jugadores, jugadas y habilidades especiales. Consulta la pestaña 'Liga' para ver las clasificaciones y los próximos partidos.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
