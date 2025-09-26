import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <FileText className="w-12 h-12 text-accent" />
            </div>
          <CardTitle className="text-4xl font-headline">Términos de Servicio</CardTitle>
          <CardDescription>
            Última Actualización: {new Date().toLocaleDateString('es-ES')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              1. Aceptación de los Términos
            </h3>
            <p>
              Al acceder o utilizar la aplicación Redzone Rendezvous (el "Servicio"), aceptas estar sujeto a estos Términos de Servicio ("Términos"). Si no estás de acuerdo con alguna parte de los términos, no podrás acceder al Servicio.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              2. Cuentas de Usuario
            </h3>
            <p>
              Cuando creas una cuenta con nosotros, debes proporcionar información que sea precisa, completa y actual en todo momento. El no hacerlo constituye una violación de los Términos, lo que puede resultar en la terminación inmediata de tu cuenta en nuestro Servicio. Eres responsable de salvaguardar la contraseña que utilizas para acceder al Servicio.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              3. Conducta del Usuario
            </h3>
            <p>
              Aceptas no utilizar el Servicio para:
              <br />- Publicar o transmitir cualquier contenido que sea disruptivo, incivil, abusivo, vulgar, profano, obsceno, odioso o acosador.
              <br />- Violar cualquier ley o regulación aplicable.
              <br />- Usar trampas, exploits, software de automatización, bots, hacks, mods o cualquier software de terceros no autorizado diseñado para modificar o interferir con el Servicio.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              4. Terminación
            </h3>
            <p>
              Podemos terminar o suspender tu cuenta inmediatamente, sin previo aviso ni responsabilidad, por cualquier motivo, incluido, entre otros, si incumples los Términos. Tras la terminación, tu derecho a usar el Servicio cesará inmediatamente.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              5. Cambios en los Términos
            </h3>
            <p>
              Nos reservamos el derecho, a nuestra entera discreción, de modificar o reemplazar estos Términos en cualquier momento. Notificaremos cualquier cambio publicando los nuevos Términos de Servicio en esta página.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
