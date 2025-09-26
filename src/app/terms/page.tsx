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
            Última Actualización: 25 de septiembre de 2025
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              1. Aceptación de los Términos
            </h3>
            <p>
              Al acceder o utilizar la aplicación Football Dice (en adelante, el "Servicio"), usted acepta estar legalmente obligado por estos Términos de Servicio ("Términos"). Si no está de acuerdo con alguna parte de los términos, no podrá acceder al Servicio.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              2. Descripción del Servicio
            </h3>
            <p>
              Football Dice es una herramienta de software automatizada que proporciona señales y análisis para el juego de casino en vivo "Football Studio Dice Live". El Servicio está destinado a ser una guía y una herramienta de apoyo para el entretenimiento. No es un servicio de apuestas y no facilita transacciones financieras relacionadas con el juego.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              3. Cuentas de Usuario
            </h3>
            <p>
              Para acceder al Servicio, debe crear una cuenta proporcionando un nombre de usuario, una dirección de correo electrónico y una contraseña. Usted es responsable de mantener la confidencialidad de su cuenta y contraseña, y de restringir el acceso a su dispositivo. Acepta la responsabilidad de todas las actividades que ocurran bajo su cuenta.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              4. Uso Aceptable y Conducta
            </h3>
            <p>
              Usted se compromete a no utilizar el Servicio para ningún propósito ilegal o prohibido por estos Términos. Se prohíbe el uso de cualquier software de automatización, bot, hack o cualquier otro software de terceros no autorizado para modificar o interferir con el Servicio.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
             5. Descargo de Responsabilidad y Limitación de Responsabilidad
            </h3>
            <p>
              El Servicio se proporciona "tal cual" y "según disponibilidad". Football Dice es una herramienta de apoyo y no garantiza ganancias ni resultados específicos. El éxito de las señales depende de múltiples factores, incluida la gestión del riesgo y la disciplina del usuario.
            </p>
            <p>
              Corpthia no se hace responsable de las pérdidas financieras incurridas como resultado del uso de las señales o de las decisiones de apuestas tomadas por el usuario. El juego de azar conlleva un riesgo inherente y debe realizarse de manera responsable.
            </p>
          </div>
           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              6. Propiedad Intelectual
            </h3>
            <p>
             El Servicio y su contenido original, características y funcionalidad son y seguirán siendo propiedad exclusiva de Corpthia y sus licenciantes.
            </p>
          </div>
           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              7. Terminación
            </h3>
            <p>
              Podemos rescindir o suspender su acceso a nuestro Servicio de inmediato, sin previo aviso ni responsabilidad, por cualquier motivo, incluido, entre otros, el incumplimiento de los Términos.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              8. Cambios en los Términos
            </h3>
            <p>
              Nos reservamos el derecho, a nuestra entera discreción, de modificar o reemplazar estos Términos en cualquier momento. Le notificaremos cualquier cambio publicando los nuevos Términos de Servicio en esta página.
            </p>
          </div>
           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              9. Ley Aplicable
            </h3>
            <p>
             Estos Términos se regirán e interpretarán de acuerdo con las leyes de la jurisdicción en la que opera Corpthia, sin tener en cuenta sus disposiciones sobre conflicto de leyes.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
