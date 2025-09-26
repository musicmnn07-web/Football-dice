import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function WarningsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AlertTriangle className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="text-4xl font-headline">
            Advertencias y Descargos de Responsabilidad Importantes
          </CardTitle>
          <CardDescription>
            Por favor, lee la siguiente información cuidadosamente antes de usar Football Dice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-4 rounded-lg border border-destructive/50 bg-destructive/10 p-6">
             <h3 className="text-2xl font-semibold font-headline text-destructive">
              ADVERTENCIA: Guía de Juego Responsable
            </h3>
            <p className="text-destructive/90">
              Es fundamental entender que los juegos de azar, como <strong>Football Studio Dice Live</strong>, son una forma de entretenimiento y no una fuente de ingresos. Jugar de manera responsable es clave para disfrutar sin poner en riesgo tu bienestar financiero y personal.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              1. Establece un presupuesto y respétalo
            </h3>
            <ul className="list-disc list-inside space-y-1">
                <li><strong>Define un límite de dinero:</strong> Antes de empezar a jugar, decide cuánto dinero estás dispuesto a perder. Utiliza solo fondos que puedas permitirte gastar en entretenimiento.</li>
                <li><strong>No persigas las pérdidas:</strong> Nunca intentes recuperar el dinero perdido. Esto es una trampa muy común que solo lleva a pérdidas mayores. Si pierdes tu presupuesto, detente.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              2. Controla el tiempo que dedicas a jugar
            </h3>
            <ul className="list-disc list-inside space-y-1">
                <li><strong>Establece un límite de tiempo:</strong> Decide de antemano cuánto tiempo vas a jugar y respétalo.</li>
                <li><strong>Haz pausas frecuentes:</strong> Tomar descansos te ayuda a mantener la claridad mental y a no dejarte llevar por la emoción del momento.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              3. Entiende el juego y sus riesgos
            </h3>
            <ul className="list-disc list-inside space-y-1">
                <li><strong>Aprende las reglas:</strong> Asegúrate de entender completamente cómo funciona el juego y cuáles son las probabilidades de ganar o perder.</li>
                <li><strong>La &quot;suerte&quot; no se puede controlar:</strong> Los resultados son completamente aleatorios. No hay estrategias que garanticen ganancias a largo plazo.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              4. No juegues bajo la influencia
            </h3>
             <ul className="list-disc list-inside space-y-1">
                <li><strong>Evita el alcohol y las drogas:</strong> Jugar mientras estás bajo la influencia de estas sustancias puede nublar tu juicio y llevarte a tomar decisiones imprudentes.</li>
                <li><strong>Juega con una mente clara:</strong> Asegúrate de estar emocionalmente estable. Evita jugar cuando te sientas estresado, triste, o ansioso.</li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              5. Busca ayuda si crees que tienes un problema
            </h3>
            <ul className="list-disc list-inside space-y-1">
                <li><strong>Reconoce las señales de alerta:</strong> Si el juego deja de ser divertido y se convierte en una necesidad, o si afecta tus finanzas y relaciones personales, es una señal de que podrías tener un problema.</li>
                <li><strong>Pide ayuda profesional:</strong> Si sientes que el juego se ha vuelto incontrolable, busca el apoyo de profesionales o de organizaciones dedicadas a la prevención y el tratamiento de la ludopatía.</li>
            </ul>
             <p className="mt-2">Recuerda siempre que el objetivo es divertirse de forma segura. Si el juego deja de ser una forma de entretenimiento, es hora de parar.</p>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
