import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";

const PoliticaCookies = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SEO
        title="Política de cookies"
        description="Información sobre las cookies y tecnologías de almacenamiento utilizadas por el sitio web de Lía Lugilde."
        noindex
      />
      <Navbar />

      <section
        aria-labelledby="cookies-title"
        className="pt-24 pb-20 md:pt-28 md:pb-28"
      >
        <div className="px-6 md:px-12 lg:px-16">
          <AnimatedSection>
            <div
              aria-hidden="true"
              className="mb-8 h-px w-full bg-foreground/20"
            />

            <h1
              id="cookies-title"
              className="max-w-4xl font-serif text-4xl font-normal leading-tight md:text-5xl lg:text-6xl"
            >
              Política de cookies
            </h1>
          </AnimatedSection>

          <div className="mt-16 max-w-3xl space-y-12 md:mt-20">
            {/* Introducción */}
            <AnimatedSection>
              <p className="font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
                Esta Política de Cookies informa sobre el uso de cookies y otras
                tecnologías de almacenamiento y recuperación de información en
                el sitio web de Lía Lugilde, accesible a través de
                lialugilde.com.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                La información se refiere tanto a las cookies como a otros
                mecanismos, por ejemplo, el almacenamiento local (localStorage)
                y el almacenamiento de sesión (sessionStorage) del navegador.
              </p>
            </AnimatedSection>

            {/* Qué son */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                ¿Qué son las cookies y tecnologías similares?
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Las cookies son pequeños archivos que un sitio web o un servicio
                de terceros puede almacenar en el navegador de la persona
                usuaria. Permiten conservar información durante un periodo
                determinado y utilizarla en posteriores solicitudes.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Existen también tecnologías con funciones similares que
                almacenan información directamente en el navegador, como
                localStorage y sessionStorage. Aunque no son cookies, también
                pueden estar sujetas a la normativa aplicable sobre
                almacenamiento y acceso a información en los dispositivos de las
                personas usuarias.
              </p>
            </AnimatedSection>

            {/* Resumen de uso */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Tecnologías utilizadas en este sitio web
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                El sitio web no incorpora herramientas propias de analítica web,
                publicidad comportamental ni sistemas destinados a elaborar
                perfiles publicitarios.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Durante las comprobaciones técnicas realizadas en el sitio web
                se ha observado almacenamiento asociado a los reproductores de
                Vimeo y al servicio de seguridad Cloudflare Turnstile utilizado
                en el formulario de contacto. No se ha observado almacenamiento
                adicional en el propio sitio web ni en el servicio de
                distribución de imágenes Cloudinary.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                La información que figura a continuación describe los elementos
                observados y su finalidad conocida. Los proveedores externos
                pueden modificar sus servicios y tecnologías, por lo que esta
                política podrá actualizarse cuando se produzcan cambios
                relevantes.
              </p>
            </AnimatedSection>

            {/* Vimeo */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Reproductores de vídeo de Vimeo
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Algunas páginas del sitio web incorporan vídeos alojados en
                Vimeo mediante reproductores integrados. Al cargar una página
                que contiene uno de estos reproductores, el navegador establece
                comunicación con los servidores de Vimeo y puede generarse
                almacenamiento asociado al reproductor y a su infraestructura de
                seguridad.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Los reproductores se configuran con el parámetro
                <code className="mx-1 rounded bg-foreground/5 px-1.5 py-0.5 text-sm text-foreground">
                  dnt=1
                </code>
                (Do Not Track). Según la documentación de Vimeo, esta
                configuración evita la instalación de nuevas cookies de
                seguimiento y limita la recopilación de datos de sesión y
                estadísticas del reproductor. No impide, sin embargo, el uso de
                determinadas cookies necesarias para la seguridad del servicio.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                En las comprobaciones realizadas en una sesión nueva se han
                observado los siguientes elementos:
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Almacenamiento de sesión
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    <code>_cfPre_tabId</code>: identificador observado en el
                    almacenamiento de sesión asociado al reproductor y a la
                    infraestructura de Cloudflare. No se ha podido confirmar de
                    forma independiente su finalidad exacta.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Cookies observadas
                  </h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 font-sans text-base leading-relaxed text-muted-foreground">
                    <li>
                      <code>__cf_bm</code>: cookie de Cloudflare utilizada para
                      la gestión y detección de tráfico automatizado.
                    </li>
                    <li>
                      <code>cf_clearance</code>: cookie de Cloudflare
                      relacionada con la validación de controles de seguridad.
                    </li>
                    <li>
                      <code>__cf_ob</code>: cookie observada bajo el dominio del
                      reproductor de Vimeo. No se ha podido confirmar su
                      finalidad exacta en la documentación consultada.
                    </li>
                  </ul>
                </div>
              </div>

              <p className="mt-5 font-sans text-base leading-relaxed text-muted-foreground">
                En una sesión limpia no se han vuelto a observar los
                identificadores de Vimeo que aparecieron en pruebas anteriores
                en el almacenamiento local. Tampoco se ha observado
                almacenamiento adicional al iniciar la reproducción del vídeo.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Para más información sobre las tecnologías utilizadas por Vimeo,
                puede consultarse su{" "}
                <a
                  href="https://help.vimeo.com/hc/es/articles/26080940921361-Cookies-del-reproductor-de-Vimeo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                >
                  documentación sobre las cookies del reproductor
                </a>
                .
              </p>
            </AnimatedSection>

            {/* Turnstile */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Cloudflare Turnstile
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                El formulario de contacto utiliza Cloudflare Turnstile como
                mecanismo de protección frente a envíos automatizados y
                actividad abusiva. Este servicio se carga en la página de
                contacto para comprobar que las interacciones con el formulario
                proceden de personas usuarias y no de sistemas automatizados.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                En las comprobaciones realizadas se ha observado el siguiente
                elemento:
              </p>

              <div className="mt-4">
                <h3 className="font-sans text-sm font-semibold text-foreground">
                  Almacenamiento local
                </h3>
                <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                  <code>cf.turnstile.u</code>: elemento almacenado en el
                  localStorage del origen de Cloudflare Turnstile
                  (challenges.cloudflare.com), asociado al funcionamiento del
                  mecanismo de protección frente a bots.
                </p>
              </div>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                En las pruebas realizadas no se han observado cookies ni
                elementos adicionales en el almacenamiento de sesión asociados a
                Turnstile. Cloudflare puede procesar señales técnicas del
                navegador y de la conexión, como la dirección IP, el agente de
                usuario y otros indicadores de seguridad, para detectar y
                prevenir actividad automatizada.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Puede consultarse más información en la{" "}
                <a
                  href="https://www.cloudflare.com/es-es/privacypolicy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                >
                  política de privacidad de Cloudflare
                </a>
                .
              </p>
            </AnimatedSection>

            {/* Servicios sin almacenamiento */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Otros servicios integrados
              </h2>

              <div className="space-y-5">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Cloudinary
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Se utiliza para alojar y distribuir imágenes del sitio web.
                    En las comprobaciones realizadas no se ha observado que este
                    servicio genere cookies ni almacenamiento local o de sesión
                    en el navegador.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Formspree
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Se utiliza para gestionar el envío de los mensajes del
                    formulario de contacto. La comunicación con este proveedor
                    se realiza al enviar el formulario. En las comprobaciones
                    realizadas durante la navegación no se ha observado
                    almacenamiento de cookies asociado a este servicio en el
                    sitio web.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Gestión */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Gestión del almacenamiento desde el navegador
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                La persona usuaria puede consultar, bloquear o eliminar las
                cookies y otros datos almacenados desde las opciones de
                privacidad y seguridad de su navegador.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                La eliminación o el bloqueo de determinados elementos puede
                afectar a la visualización de los vídeos integrados o al
                funcionamiento del sistema de protección del formulario de
                contacto.
              </p>
            </AnimatedSection>

            {/* Actualización */}
            <AnimatedSection>
              <div className="border-t border-foreground/10 pt-6">
                <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                  Actualización de esta política
                </h2>

                <p className="font-sans text-base leading-relaxed text-muted-foreground">
                  Esta Política de Cookies podrá actualizarse cuando se
                  incorporen, modifiquen o eliminen servicios o tecnologías que
                  utilicen cookies u otros mecanismos de almacenamiento y acceso
                  a información en el dispositivo de la persona usuaria.
                </p>
              </div>
            </AnimatedSection>

            {/* Contacto */}
            <AnimatedSection>
              <div className="border-t border-foreground/10 pt-6">
                <p className="font-sans text-base leading-relaxed text-muted-foreground">
                  Para cualquier cuestión relacionada con esta Política de
                  Cookies o con el uso de tecnologías de almacenamiento en este
                  sitio web, puede ponerse en contacto con:
                </p>

                <a
                  href="mailto:lia@flugilde.es"
                  className="
                    mt-3 inline-block
                    font-sans text-base text-foreground
                    underline underline-offset-2
                    transition-opacity
                    hover:opacity-60
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-foreground
                    focus-visible:ring-offset-4
                    focus-visible:ring-offset-background
                  "
                >
                  lia@flugilde.es
                </a>
              </div>
            </AnimatedSection>

            {/* Fecha */}
            <AnimatedSection>
              <p className="border-t border-foreground/10 pt-6 font-sans text-xs leading-relaxed text-muted-foreground">
                Última actualización: diciembre de 2026.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PoliticaCookies;
