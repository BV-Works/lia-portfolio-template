import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import SEO from "@/components/SEO";

const PoliticaPrivacidad = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SEO
        title="Política de privacidad"
        description="Información sobre el tratamiento de datos personales en el sitio web de Lía Lugilde."
        noindex
      />
      <Navbar />

      <section
        aria-labelledby="privacy-title"
        className="pt-32 pb-20 md:pt-28 md:pb-28"
      >
        <div className="px-6 md:px-12 lg:px-16">
          <AnimatedSection>
            <div
              aria-hidden="true"
              className="mb-8 h-px w-full bg-foreground/20"
            />

            <h1
              id="privacy-title"
              className="max-w-4xl font-serif text-4xl font-normal leading-tight md:text-5xl lg:text-6xl"
            >
              Política de privacidad
            </h1>
          </AnimatedSection>

          <div className="mt-16 max-w-3xl space-y-12 md:mt-20">
            {/* Introducción */}
            <AnimatedSection>
              <p className="font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
                Esta Política de Privacidad informa sobre cómo se tratan los
                datos personales de las personas que visitan este sitio web o se
                ponen en contacto con Lía Lugilde a través de sus formularios y
                canales de comunicación.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                El tratamiento de datos personales se realiza conforme al
                Reglamento (UE) 2016/679, General de Protección de Datos (RGPD),
                y a la Ley Orgánica 3/2018, de Protección de Datos Personales y
                garantía de los derechos digitales (LOPDGDD).
              </p>
            </AnimatedSection>

            {/* Responsable */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Responsable del tratamiento
              </h2>

              <div className="space-y-2 font-sans text-base leading-relaxed text-muted-foreground">
                <p>
                  <strong className="font-semibold text-foreground">
                    Lía Fernández Lugilde
                  </strong>
                </p>
                <p>
                  Domicilio: Avda. Príncipe de Asturias, 29, 4ºD, Gijón,
                  Asturias, C.P. 33213.
                </p>
                <p>NIF: 58430099W</p>
                <p>
                  Correo electrónico:{" "}
                  <a
                    href="mailto:lia@flugilde.es"
                    className="text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    lia@flugilde.es
                  </a>
                </p>
              </div>
            </AnimatedSection>

            {/* Datos tratados */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Datos personales tratados
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Los datos personales tratados dependen de la forma en que la
                persona usuaria interactúe con el sitio web.
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Formulario de contacto
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Cuando una persona envía una consulta mediante el formulario
                    de contacto, se recogen los datos que proporciona
                    voluntariamente: nombre, dirección de correo electrónico y
                    contenido del mensaje.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Navegación y seguridad
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Al acceder al sitio web, los proveedores de alojamiento,
                    distribución de contenidos y seguridad pueden tratar
                    determinados datos técnicos necesarios para entregar las
                    páginas y proteger los servicios, como la dirección IP,
                    información del navegador, datos de conexión y registros
                    técnicos de seguridad.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Servicios multimedia integrados
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Cuando se visualizan páginas que incorporan vídeos de Vimeo
                    o imágenes distribuidas mediante Cloudinary, estos
                    proveedores pueden recibir datos técnicos de la conexión y
                    del navegador necesarios para entregar sus contenidos.
                  </p>
                </div>
              </div>

              <p className="mt-5 font-sans text-base leading-relaxed text-muted-foreground">
                Se recomienda no incluir en los mensajes información
                especialmente sensible ni datos personales de terceras personas
                que no sean necesarios para atender la consulta.
              </p>
            </AnimatedSection>

            {/* Finalidades */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Finalidades del tratamiento
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Los datos personales se utilizan exclusivamente para las
                siguientes finalidades:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 font-sans text-base leading-relaxed text-muted-foreground">
                <li>
                  Recibir, gestionar y responder las consultas y solicitudes
                  enviadas a través del formulario de contacto.
                </li>
                <li>
                  Mantener las comunicaciones necesarias para atender una
                  posible colaboración, encargo o relación profesional.
                </li>
                <li>
                  Garantizar la seguridad del sitio web y prevenir envíos
                  automatizados, abusos y actividad maliciosa.
                </li>
                <li>
                  Proporcionar correctamente los contenidos, imágenes y vídeos
                  integrados en las páginas del sitio web.
                </li>
              </ul>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Los datos no se utilizan para elaborar perfiles comerciales,
                realizar publicidad comportamental ni enviar comunicaciones
                comerciales no solicitadas. Tampoco se realizan decisiones
                automatizadas con efectos jurídicos o significativos para las
                personas usuarias.
              </p>
            </AnimatedSection>

            {/* Legitimación */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Base jurídica del tratamiento
              </h2>

              <div className="space-y-5 font-sans text-base leading-relaxed text-muted-foreground">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Gestión de consultas y solicitudes
                  </h3>
                  <p className="mt-2">
                    La base jurídica es la aplicación de medidas
                    precontractuales a petición de la persona interesada, cuando
                    la consulta esté relacionada con la posible contratación de
                    servicios, conforme al artículo 6.1.b del RGPD.
                  </p>
                  <p className="mt-3">
                    Para otras consultas o comunicaciones que no tengan
                    naturaleza precontractual, el tratamiento podrá basarse en
                    el interés legítimo de atender y gestionar las
                    comunicaciones recibidas, conforme al artículo 6.1.f del
                    RGPD.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Seguridad y prevención de abusos
                  </h3>
                  <p className="mt-2">
                    El tratamiento de datos técnicos necesario para proteger el
                    formulario y el sitio web se basa en el interés legítimo de
                    mantener la seguridad, disponibilidad e integridad de los
                    servicios, conforme al artículo 6.1.f del RGPD.
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Obligaciones legales
                  </h3>
                  <p className="mt-2">
                    Cuando exista una relación profesional o contractual,
                    determinados datos podrán tratarse para cumplir las
                    obligaciones legales aplicables, conforme al artículo 6.1.c
                    del RGPD.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Carácter de los datos */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Carácter obligatorio de los datos
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Los datos solicitados en el formulario de contacto son
                necesarios para poder identificar y responder a la consulta. Si
                no se facilitan los datos imprescindibles, no será posible
                gestionar el envío o responder adecuadamente a la solicitud.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                El envío de una consulta no obliga a establecer una relación
                contractual ni implica la incorporación de la persona interesada
                a una lista de comunicaciones comerciales.
              </p>
            </AnimatedSection>

            {/* Proveedores */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Proveedores y destinatarios de los datos
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Para prestar los servicios del sitio web se utilizan proveedores
                tecnológicos que pueden tratar datos personales por cuenta de la
                responsable o recibir datos técnicos necesarios para prestar sus
                propios servicios.
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Formspree
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Proveedor utilizado para recibir y gestionar los mensajes
                    enviados mediante el formulario de contacto y hacer posible
                    su entrega a la responsable.
                  </p>
                  <a
                    href="https://formspree.io/legal/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-sans text-sm text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    Política de privacidad de Formspree
                  </a>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Cloudflare Turnstile
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Servicio utilizado para proteger el formulario frente a
                    envíos automatizados y actividad abusiva. Puede procesar
                    señales técnicas del navegador y de la conexión, como la
                    dirección IP, el agente de usuario y otros indicadores de
                    seguridad. No necesita acceder al contenido del mensaje para
                    realizar esta función.
                  </p>
                  <a
                    href="https://www.cloudflare.com/es-es/turnstile-privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-sans text-sm text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    Información de privacidad de Cloudflare Turnstile
                  </a>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    GitHub Pages y gestión DNS de Cloudflare
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    GitHub Pages aloja el sitio web. Cloudflare proporciona la
                    gestión del servicio DNS del dominio y, de forma
                    independiente, el servicio Turnstile descrito en este
                    apartado. Estos proveedores pueden tratar datos técnicos
                    necesarios para prestar sus respectivos servicios.
                  </p>
                  <a
                    href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-sans text-sm text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    Política de privacidad de GitHub
                  </a>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Vimeo
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Proveedor de los reproductores de vídeo integrados en
                    determinadas páginas. Al cargar estos reproductores, Vimeo
                    puede recibir datos técnicos de conexión y del navegador
                    necesarios para proporcionar el contenido y proteger su
                    servicio. Los reproductores se configuran con el parámetro
                    dnt=1 para limitar la recopilación de datos de sesión y
                    analítica.
                  </p>
                  <a
                    href="https://vimeo.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-sans text-sm text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    Política de privacidad de Vimeo
                  </a>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    Cloudinary
                  </h3>
                  <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                    Servicio utilizado para alojar y distribuir las imágenes que
                    se muestran en el sitio web. Su utilización puede implicar
                    el tratamiento de datos técnicos de conexión necesarios para
                    entregar los recursos solicitados.
                  </p>
                  <a
                    href="https://cloudinary.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-sans text-sm text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
                  >
                    Política de privacidad de Cloudinary
                  </a>
                </div>
              </div>

              <p className="mt-5 font-sans text-base leading-relaxed text-muted-foreground">
                Estos proveedores intervienen en la prestación de servicios
                técnicos del sitio web. No se venden ni se comercializan los
                datos personales de las personas usuarias.
              </p>
            </AnimatedSection>

            {/* Transferencias */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Transferencias internacionales de datos
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Algunos de los proveedores tecnológicos utilizados pueden estar
                establecidos fuera del Espacio Económico Europeo o utilizar
                infraestructuras situadas en terceros países. En consecuencia,
                la prestación de sus servicios puede implicar transferencias
                internacionales de datos personales.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Cuando se produzcan dichas transferencias, deberán realizarse de
                conformidad con los requisitos del RGPD y contar con una
                decisión de adecuación o con las garantías y mecanismos
                legalmente previstos para cada caso.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Para obtener información sobre el tratamiento de datos y las
                posibles transferencias internacionales realizadas por estos
                proveedores, pueden consultarse sus respectivas políticas de
                privacidad y documentación legal.
              </p>
            </AnimatedSection>

            {/* Conservación */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Conservación de los datos
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Los datos personales se conservarán durante el tiempo necesario
                para atender la consulta o solicitud que haya motivado su
                recogida.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Una vez atendida, los datos se conservarán únicamente cuando sea
                necesario para mantener el seguimiento de una posible relación
                profesional, cumplir obligaciones legales o determinar y atender
                posibles responsabilidades derivadas del tratamiento. Cuando
                dejen de ser necesarios, se suprimirán o, cuando proceda,
                quedarán debidamente bloqueados durante los plazos legalmente
                aplicables.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Los registros técnicos y datos tratados por los proveedores se
                conservarán conforme a los plazos y condiciones establecidos
                para cada servicio.
              </p>
            </AnimatedSection>

            {/* Derechos */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Derechos de las personas interesadas
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                Las personas cuyos datos personales sean tratados pueden
                ejercer, cuando se cumplan los requisitos legales, los
                siguientes derechos:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-5 font-sans text-base leading-relaxed text-muted-foreground">
                <li>Acceder a sus datos personales.</li>
                <li>Solicitar la rectificación de datos inexactos.</li>
                <li>Solicitar la supresión de sus datos cuando corresponda.</li>
                <li>
                  Solicitar la limitación del tratamiento en los supuestos
                  previstos legalmente.
                </li>
                <li>Oponerse al tratamiento cuando la normativa lo permita.</li>
                <li>
                  Solicitar la portabilidad de los datos cuando resulte
                  aplicable.
                </li>
                <li>
                  Retirar el consentimiento cuando el tratamiento se base en él,
                  sin que ello afecte a la licitud del tratamiento realizado con
                  anterioridad a su retirada.
                </li>
              </ul>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                Para ejercer estos derechos, puede enviarse una solicitud a la
                dirección de correo electrónico indicada en el apartado de
                contacto, identificando el derecho que se desea ejercer. Cuando
                sea necesario verificar la identidad de la persona solicitante,
                podrá pedirse información adicional proporcionada y adecuada a
                tal fin.
              </p>

              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                También se puede presentar una reclamación ante la Agencia
                Española de Protección de Datos si se considera que el
                tratamiento de los datos personales no se ajusta a la normativa
                aplicable.
              </p>

              <a
                href="https://www.aepd.es/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-sans text-base text-foreground underline underline-offset-2 transition-opacity hover:opacity-60"
              >
                www.aepd.es
              </a>
            </AnimatedSection>

            {/* Seguridad */}
            <AnimatedSection>
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                Seguridad de los datos
              </h2>

              <p className="font-sans text-base leading-relaxed text-muted-foreground">
                La responsable adopta medidas técnicas y organizativas
                razonables para proteger los datos personales frente a su
                pérdida, alteración, acceso no autorizado o tratamiento
                indebido, teniendo en cuenta la naturaleza de los datos, los
                riesgos del tratamiento y las características de los servicios
                utilizados.
              </p>
            </AnimatedSection>

            {/* Modificaciones */}
            <AnimatedSection>
              <div className="border-t border-foreground/10 pt-6">
                <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider">
                  Actualización de esta política
                </h2>

                <p className="font-sans text-base leading-relaxed text-muted-foreground">
                  Esta Política de Privacidad podrá actualizarse para reflejar
                  cambios normativos, técnicos o en los servicios utilizados por
                  el sitio web. Se recomienda consultar periódicamente esta
                  página para conocer su versión vigente.
                </p>
              </div>
            </AnimatedSection>

            {/* Contacto */}
            <AnimatedSection>
              <div className="border-t border-foreground/10 pt-6">
                <p className="font-sans text-base leading-relaxed text-muted-foreground">
                  Para cualquier cuestión relacionada con esta Política de
                  Privacidad o con el tratamiento de datos personales, puede
                  ponerse en contacto con la responsable a través de:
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

export default PoliticaPrivacidad;
