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
          <CardTitle className="text-4xl font-headline">Política de Privacidad de Football Dice</CardTitle>
          <CardDescription>
            Última actualización: 25 de septiembre de 2025
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <p>
            Esta Política de Privacidad describe cómo Corpthia, el desarrollador de la aplicación Football Dice, recopila, utiliza y protege la información que nos proporcionas. Al usar nuestra aplicación, aceptas la recopilación y el uso de información de acuerdo con esta política.
          </p>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              1. Recopilación de Información
            </h3>
            <p>
              <strong>Datos de perfil de usuario:</strong>
              <br />
              La única información personal que recopilamos es aquella que nos proporcionas directamente al crear tu perfil para iniciar sesión en la aplicación. Esta información puede incluir:
            </p>
            <ul className="list-disc list-inside space-y-1">
                <li>Un nombre de usuario o apodo.</li>
                <li>Una dirección de correo electrónico.</li>
                <li>Una contraseña (que se almacena de forma segura y encriptada).</li>
            </ul>
            <p>
              No recopilamos ni almacenamos ningún otro tipo de información personal, como tu nombre real, número de teléfono, ubicación geográfica o datos de contacto.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              2. Uso de la Información
            </h3>
            <p>
              La información que recopilamos de tu perfil de usuario tiene un único propósito:
            </p>
             <ul className="list-disc list-inside space-y-1">
                <li><strong>Gestión del perfil:</strong> Utilizar tu nombre de usuario y correo electrónico para crear y gestionar tu perfil en la aplicación, permitiéndote iniciar sesión y acceder a las funciones del bot.</li>
                <li><strong>Seguridad y soporte:</strong> Utilizar tu correo electrónico para verificar tu identidad y, si es necesario, brindarte soporte técnico o ayudarte a recuperar tu cuenta.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              3. Divulgación de Información
            </h3>
            <p>
              No compartimos, vendemos, alquilamos ni divulgamos tu información personal a terceros. Tu información se utiliza exclusivamente para los fines descritos en esta política.
            </p>
          </div>

           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              4. Seguridad de los Datos
            </h3>
            <p>
              La seguridad de tu información es muy importante para nosotros. Hemos implementado medidas de seguridad razonables para proteger los datos de tu perfil de usuario contra el acceso no autorizado, la divulgación, la alteración o la destrucción. Sin embargo, recuerda que ningún método de transmisión a través de Internet o de almacenamiento electrónico es 100% seguro.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              5. Derechos del Usuario
            </h3>
            <p>
              Como usuario, tienes derecho a:
            </p>
             <ul className="list-disc list-inside space-y-1">
                <li><strong>Acceder a tus datos:</strong> Puedes solicitar una copia de los datos de tu perfil que hemos recopilado.</li>
                <li><strong>Corregir tus datos:</strong> Puedes actualizar o corregir cualquier información de tu perfil que consideres incorrecta o incompleta.</li>
                <li><strong>Eliminar tus datos:</strong> Puedes solicitar la eliminación completa de tu perfil y todos los datos asociados. Para hacerlo, contáctanos a través del correo electrónico proporcionado a continuación.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              6. Enlaces a Sitios de Terceros
            </h3>
            <p>
              Nuestra aplicación puede contener enlaces a sitios web o servicios de terceros (como el sitio del juego real). No somos responsables de las prácticas de privacidad ni del contenido de esos sitios. Te recomendamos revisar las políticas de privacidad de cualquier sitio de terceros que visites.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              7. Cambios en esta Política de Privacidad
            </h3>
            <p>
              Podemos actualizar nuestra Política de Privacidad de vez en cuando. Te notificaremos cualquier cambio publicando la nueva política en esta página y actualizando la fecha de "Última actualización". Te recomendamos revisar esta política periódicamente para estar al tanto de cualquier cambio.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              8. Contacto
            </h3>
            <p>
              Si tienes preguntas sobre esta Política de Privacidad, puedes contactarnos a través de: soporte@footballdice.com
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
