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
            Por favor, lee la siguiente información cuidadosamente antes de usar Redzone Rendezvous.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Compras Dentro de la Aplicación
            </h3>
            <p>
              Esta aplicación contiene compras opcionales dentro de la aplicación. Estas pueden mejorar la jugabilidad pero no son necesarias para jugar o ganar. Por favor, gestiona la configuración de tu dispositivo si deseas restringir las compras dentro de la aplicación.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Adicción y Juego Responsable
            </h3>
            <p>
              Nuestro juego está diseñado para ser atractivo, pero es importante jugar de manera responsable. Toma descansos regulares y no permitas que el juego interfiera con tus responsabilidades diarias. Si sientes que tus hábitos de juego se están volviendo problemáticos, busca ayuda de un profesional.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Uso de Datos
            </h3>
            <p>
              Redzone Rendezvous requiere una conexión a internet para el multijugador en línea y otras funciones. Esto puede consumir datos de tu plan móvil. Por favor, sé consciente de tu uso de datos, especialmente cuando no estés conectado a una red Wi-Fi.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Juego Limpio
            </h3>
            <p>
              El uso de software de terceros, trampas o exploits está estrictamente prohibido. Cualquier cuenta que se encuentre participando en tales actividades será sujeta a una prohibición permanente sin previo aviso. Mantengamos el juego justo y divertido para todos.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
