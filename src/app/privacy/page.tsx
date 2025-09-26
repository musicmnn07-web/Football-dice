import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="text-4xl font-headline">Política de Privacidad</CardTitle>
          <CardDescription>
            Última Actualización: {new Date().toLocaleDateString('es-ES')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Introducción
            </h3>
            <p>
              Redzone Rendezvous ("nosotros", "nuestro" o "nos") se compromete a proteger tu privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y salvaguardamos tu información cuando usas nuestra aplicación móvil.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Información que Recopilamos
            </h3>
            <p>
              Podemos recopilar información sobre ti de varias maneras. La información que podemos recopilar a través de la Aplicación incluye:
              <br />- <strong>Datos Personales:</strong> Información de identificación personal, como tu nombre de usuario, dirección de correo electrónico y foto de perfil, que nos proporcionas voluntariamente al elegir participar en diversas actividades relacionadas con la Aplicación.
              <br />- <strong>Datos de Juego:</strong> Recopilamos datos relacionados con tu actividad en el juego, como tu progreso en el juego, estadísticas de jugadores e historial de partidos para mejorar tu experiencia.
              <br />- <strong>Datos del Dispositivo:</strong> Información sobre tu dispositivo móvil, incluido el ID del dispositivo, el modelo y el sistema operativo, para optimizar el rendimiento y solucionar problemas.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Uso de Tu Información
            </h3>
            <p>
              Tener información precisa sobre ti nos permite ofrecerte una experiencia fluida, eficiente y personalizada. Específicamente, podemos usar la información recopilada sobre ti a través de la Aplicación para:
              <br />- Crear y gestionar tu cuenta.
              <br />- Personalizar y mejorar tu experiencia de juego.
              <br />- Monitorear y analizar el uso y las tendencias para mejorar la Aplicación.
              <br />- Notificarte sobre actualizaciones de la Aplicación.
            </p>
          </div>
           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Seguridad de los Datos
            </h3>
            <p>
              Utilizamos medidas de seguridad administrativas, técnicas y físicas para ayudar a proteger tu información personal. Si bien hemos tomado medidas razonables para proteger la información personal que nos proporcionas, ten en cuenta que, a pesar de nuestros esfuerzos, ninguna medida de seguridad es perfecta o impenetrable.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Contáctanos
            </h3>
            <p>
              Si tienes preguntas o comentarios sobre esta Política de Privacidad, por favor contáctanos en: privacy@redzonerendezvous.com
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
