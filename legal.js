/* ===== Mangiamo: textos legales (BORRADOR para revisión de un/a abogado/a) =====
   Se muestran desde el asistente inicial y desde Ajustes. Mientras LG_DRAFT sea true
   se avisa que el texto está pendiente de revisión legal. */
var LG_VERSION='2026-12-15';
var LG_DRAFT=false;
var LG_TITLES={terms:'Términos y condiciones',privacy:'Política de privacidad'};
var LG={
terms:
'<h3>1. Qué es Mangiamo y quién la ofrece</h3><p>Mangiamo es una aplicación gratuita para organizar comidas, armar la semana y preparar la lista de compras. Funciona en tu dispositivo y no requiere cuenta. La desarrolla y ofrece <b>Abel García</b>, a título personal, desde Argentina. Contacto: Ajustes → Contacto.</p>'+
'<h3>2. No reemplaza a un profesional de la salud</h3><p>Mangiamo es una herramienta de organización. <b>No brinda diagnóstico, tratamiento ni asesoramiento médico o nutricional.</b> Todas las dietas, menús y cantidades deben ser <b>consultados y aprobados por un/a nutricionista o profesional de la salud</b> antes de seguirlos, especialmente si tenés una condición de salud, alergia o intolerancia, estás embarazada o en lactancia, o si se trata de niñas, niños o adolescentes.</p>'+
'<p>Las dietas veganas pueden requerir suplementar vitamina B12 y otros nutrientes con indicación profesional. En las opciones “Sin TACC” los ingredientes se indican de forma general: verificá siempre que cada producto que compres esté certificado como Sin TACC.</p>'+
'<h3>3. Quiénes pueden usarla</h3><p>Mangiamo es para personas <b>mayores de 18 años</b>. Si cargás datos de menores a tu cargo, lo hacés como adulto responsable y sos quien decide qué se les ofrece, con su profesional de referencia.</p>'+
'<h3>4. Tus datos y tu responsabilidad</h3><p>Todo lo que cargás se guarda <b>solo en tu dispositivo</b>, cifrado. El desarrollador no tiene copia ni acceso. Por eso sos responsable de hacer copias de seguridad (Ajustes → Copia de seguridad). Si borrás los datos del navegador, cambiás de dispositivo o el sistema limpia el almacenamiento (algunos navegadores lo hacen tras un tiempo sin uso), podés perder tu información si no tenés un backup.</p>'+
'<p>Para entrar a Mangiamo no hace falta clave. La contraseña se pide solo al hacer un backup, para cifrar ese archivo. <b>No hay forma de recuperarla</b>: si la olvidás, no vas a poder abrir ese backup.</p>'+
'<h3>5. Comidas importadas o generadas con IA</h3><p>Podés importar comidas creadas con herramientas de inteligencia artificial. Esos contenidos pueden tener errores: revisalos y consultalos con un profesional. Mangiamo no verifica su exactitud nutricional.</p>'+
'<h3>6. Uso gratuito y aportes voluntarios</h3><p>Mangiamo es gratuita y sin publicidad. Los aportes (Mercado Pago, Cafecito, PayPal, Buy Me a Coffee) son <b>voluntarios</b>, no son el pago de un servicio y no otorgan ventajas ni derechos adicionales. Esos servicios son de terceros y se rigen por sus propias condiciones.</p>'+
'<h3>7. Sin garantías y limitación de responsabilidad</h3><p>Mangiamo se ofrece “tal cual”, sin garantía de disponibilidad ni de resultados. En la máxima medida que permita la ley, el desarrollador no responde por decisiones alimentarias, reacciones adversas, errores en las recetas o cantidades, ni por la pérdida de datos. Esto no limita los derechos que la ley te reconoce como consumidor/a y que no pueden renunciarse.</p>'+
'<h3>8. Propiedad intelectual</h3><p>La aplicación y sus contenidos pertenecen a su desarrollador. Los datos que cargás son tuyos.</p>'+
'<h3>9. Cambios</h3><p>Estos términos pueden actualizarse. La versión vigente figura en la app con su fecha. Si cambian, la app te pide que los vuelvas a aceptar.</p>'+
'<h3>10. Ley aplicable y contacto</h3><p>Se rigen por las leyes de la República Argentina. Para consultas o ideas, usá la sección Contacto de Ajustes.</p>',
privacy:
'<h3>Resumen</h3><p><b>Tus datos viven en tu dispositivo, cifrados. No hay cuentas, servidor ni base de datos del desarrollador.</b> No recibimos ni vemos lo que cargás.</p>'+
'<h3>Responsable</h3><p>Abel García, a título personal, Argentina (contacto: Ajustes → Contacto). Como los datos quedan solo en tu dispositivo, quien decide qué se carga y qué se hace con esa información sos vos.</p>'+
'<h3>1. Qué datos usa Mangiamo</h3><p>Nombres o apodos de las personas que agregues, las dietas que elijas, las comidas, las semanas armadas, lo que tengas en casa y la lista de compras. Según lo que cargues, esa información puede permitir deducir datos de salud (por ejemplo, una dieta sin gluten). La ley argentina los considera <b>datos sensibles</b>, por eso se guardan cifrados y solo en tu dispositivo.</p>'+
'<h3>2. Dónde se guardan</h3><p>En el almacenamiento de tu navegador, cifrados con AES-GCM. La clave queda guardada en tu dispositivo, así que la app se abre sin contraseña. Nada de esto se envía a ningún servidor.</p>'+
'<h3>3. Qué no hacemos</h3><p>No usamos publicidad, analítica ni rastreo de comportamiento, no vendemos ni cedemos datos y no pedimos registro.</p>'+
'<h3>4. Copias de seguridad</h3><p>El backup es un archivo cifrado con la contraseña que elegís al hacerlo. Lo guardás o compartís vos (correo, Drive, WhatsApp, etc.). El desarrollador no lo recibe. Si no hacés backups y se borran los datos del navegador, se pierde todo: la app te recuerda hacerlos cada tanto.</p>'+
'<h3>5. Alojamiento y terceros</h3><p>La aplicación se descarga desde GitHub Pages, que puede registrar datos técnicos de la visita (como la dirección IP) según su propia política. Los enlaces de aportes llevan a servicios de terceros (Mercado Pago, Cafecito, PayPal, Buy Me a Coffee), con sus propias políticas.</p>'+
'<h3>6. Contacto</h3><p>El formulario de contacto abre tu aplicación de correo con el mensaje armado. Solo llega si vos lo enviás, y Mangiamo no adjunta tus datos.</p>'+
'<h3>7. Tus derechos</h3><p>Como los datos están solo en tu dispositivo, los controlás vos: podés verlos, corregirlos y borrarlos desde la app (eliminar un espacio) o borrando los datos del sitio en tu navegador. La Ley 25.326 de Protección de Datos Personales te reconoce derechos de acceso, rectificación y supresión; su órgano de control es la Agencia de Acceso a la Información Pública.</p>'+
'<h3>8. Menores</h3><p>Mangiamo es para mayores de 18 años. Quien cargue datos de menores a su cargo lo hace como adulto responsable.</p>'+
'<h3>9. Consentimiento</h3><p>Al aceptar los Términos y esta Política prestás tu consentimiento al tratamiento descrito, incluido el de los datos sensibles que vos mismo cargues (tuyos o de personas a tu cargo), y confirmás que tenés derecho a hacerlo. Podés retirarlo cuando quieras dejando de usar la app y borrando sus datos.</p>'+
'<h3>10. Cambios</h3><p>Si esta política cambia, se actualiza la fecha y te pedimos que la vuelvas a aceptar en la app.</p>'
};

/* Si los términos cambiaron desde que se aceptaron (o nunca se guardó la aceptación), se piden de nuevo. */
function lgCheck(){
  if(typeof WS!=='undefined'&&WS.welcome)return;
  var c=Vault.get('morfiws_consent',null);
  if(c&&c.terms===LG_VERSION)return;
  var o=document.createElement('div');o.id='lgchk';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:95;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
  o.innerHTML='<div class="card" style="max-width:420px;width:100%">'+
    '<h1 style="font-size:20px;margin-bottom:6px">📄 '+(c?'Actualizamos los términos':'Antes de seguir')+'</h1>'+
    '<p class="mut" style="font-size:14px">Tus datos siguen solo en este dispositivo, cifrados, y para entrar no hace falta clave. Hacé backups seguido: si se borran los datos del navegador y no tenés uno, se pierde todo.</p>'+
    '<p style="font-size:14px"><button type="button" class="btn" onclick="lgOpen(\'terms\')">Leer términos</button><button type="button" class="btn" onclick="lgOpen(\'privacy\')">Leer privacidad</button></p>'+
    '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;margin:6px 0 12px"><input type="checkbox" id="lgok"> Soy mayor de 18 años y acepto los Términos y la Política de privacidad.</label>'+
    '<div id="lgerr"></div><button class="btn pri" id="lggo">Continuar</button></div>';
  document.body.appendChild(o);
  document.getElementById('lggo').onclick=function(){
    if(!document.getElementById('lgok').checked){wsErr('lgerr','Tildá la casilla para continuar.');return;}
    Vault.set('morfiws_consent',{adult:true,terms:LG_VERSION,at:new Date().toISOString()});
    o.parentNode.removeChild(o);
  };
}
