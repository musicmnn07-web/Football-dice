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
            Presentación del bot de señales Football Dice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <p>
              El bot Football Dice es una herramienta automatizada diseñada para ofrecer señales y análisis para el juego Football Studio Dice Live. Basado en un análisis constante de patrones, rachas, colores y probabilidades, el bot te proporciona indicaciones para optimizar tu estrategia.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              ¿Cómo funciona?
            </h3>
            <p>
              El bot envía señales las 24 horas del día, los 7 días de la semana, indicando en qué color apostar (Rojo/Local o Azul/Visitante). Cada señal incluye una indicación de protección al empate, ofreciendo una estrategia más completa.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Sistema de Martingala
            </h3>
            <p>
              Nuestras señales operan con un sistema de Martingala de dos niveles para maximizar las posibilidades de éxito:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Apuesta inicial (nivel 0):</strong> Se realiza la apuesta según la señal principal.</li>
              <li><strong>Primer nivel de Martingala:</strong> Si la apuesta inicial no es exitosa, se activa el primer nivel.</li>
              <li><strong>Segundo nivel de Martingala:</strong> Si el primer nivel no tiene éxito, se pasa al segundo.</li>
            </ul>
            <p>
              Una señal se considera ganadora si el resultado es favorable en cualquier nivel (inicial, primer o segundo nivel), o si se produce un empate. Si la señal se pierde en el segundo nivel de Martingala, se da por finalizada.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Consideraciones importantes
            </h3>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Herramienta de apoyo:</strong> Football Dice es una guía automatizada. No garantiza ganancias y no es infalible. Su éxito depende de un uso responsable y una gestión adecuada de tu capital.</li>
              <li><strong>Responsabilidad:</strong> La empresa Corpthia no se hace responsable de las pérdidas que puedan ocurrir. El uso del bot y las apuestas son responsabilidad exclusiva del usuario.</li>
              <li><strong>Manejo emocional:</strong> Este bot requiere disciplina. Si no puedes controlar tus emociones al apostar, te recomendamos no utilizarlo. Sigue las reglas de la estrategia y evita tomar decisiones impulsivas.</li>
              <li><strong>Solo para adultos:</strong> Este servicio es exclusivamente para mayores de edad.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
