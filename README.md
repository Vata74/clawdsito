# Clawdsito

Clawd vive arriba del chat de Claude Code. Reacciona a lo que hace Claude, baila con tu música y juega un RPG por áreas: cazar, trabajar, fabricar equipo y pelear con dragones, solo o con amigos.

![Clawd](docs/hero.gif)

## Instalar

En Claude Code, escribí:

```
/plugin install clawdsito --marketplace Vata74/clawdsito
```

Para que se actualice solo, una única vez: `/plugin`, Marketplaces, `clawdsito`, Enable auto-update. Claude Code lo trae apagado para los plugins que no son de Anthropic. Desde ahí, la versión nueva se baja sola mientras lo usás y se carga la próxima vez que lo abrís, o en el momento con `/reload-plugins`.

Si te quedaste con una versión vieja, el menú avisa y tiene un botón que la actualiza. La partida no se desarma: con cuenta, la guarda y la decide el servidor.

Si tu versión no acepta ese comando, son dos: `/plugin marketplace add Vata74/clawdsito` y después `/plugin install clawdsito@clawdsito`.

## Jugar

**[La wiki](https://clawdsito-wiki.netlify.app)** explica cada cosa y tiene todos los números. En el juego se abre con el botón **Wiki** del menú, que lleva a la página de la pantalla en la que estés, o con `/wiki`.

El botón **Menú**, a la derecha de Clawd, tiene todo. También hay comandos:

| Comando | Qué hace |
| --- | --- |
| `/menu` | Abre el panel |
| `/wiki` | Abre la wiki |
| `/cazar`, `/aventura` | Pelea con monstruos |
| `/talar`, `/pescar`, `/recoger`, `/minar` | Junta materiales |
| `/cuenta` | Entra con Google |
| `/amigos APODO` | Elige tu apodo la primera vez; después, agrega a un amigo |
| `/grupo APODO` | Invita a un amigo a pelear juntos con el dragón |
| `/evento` | Suma a Clawd al evento de un amigo |
| `/pelota` | Tirarle una pelota a Clawd. También sirve tocar el lugar por donde camina |
| `/caballo` | El caballo: entrenarlo, criarlo y correr |
| `/oficios` | En qué se está haciendo bueno Clawd |
| `/logros` | Los logros, que pagan monedas épicas y dejan títulos |
| `/apuestas` | Cara o cruz, dado, vasos, tragamonedas, rueda, veintiuno, lotería y el Dado gigante, con monedas del juego |
| `/mascotas` | Las mascotas: mandarlas a cavar, buscar o aprender, fusionarlas y competir |
| `/gremio` | El gremio: asaltar juntos, tareas y premios de cada semana |
| `/loteria`, `/loteria 3` | El pozo del día, y comprar boletos |
| `/santevil` | Pegarle al jefe que comparten todos en Navidad |
| `/banco` | Guarda y saca monedas; las guardadas dan más experiencia |
| `/alquimia` | 25 pociones que mejoran a Clawd por unas horas, y los frascos para prepararlas |
| `/retos` | La misión épica, el ultraentrenamiento, la cima y el vacío |
| `/vacio` | Las cinco áreas después de la 15: lo que se junta entre todos para abrirlas, sus contras y cómo entrar |
| `/galaxia` | El mapa de planetas, los módulos y cómo mejorarlos, la recolectora, las recetas y los calabozos, solo o de a dos |
| `/eternidad` | Los dragones eternos y su equipo, después de vencer dos veces en la cima |
| `/mejoras` | Mejoras que paga uno y aprovechan todos, el monstruo del día y el oficio de la semana |
| `/codigo CLAWD` | Cobra un código de regalo |
| `/fiesta` | La fiesta del momento (verano, enamorados, aniversario, Pascua, amistad, caballo, primavera o brujas) y los deseos |
| `/coleccion` | El álbum de cartas, la baraja y los artefactos |
| `/mano` | La mano de cartas de cada día y las cartas redondas |
| `/estilo` | La tienda que se paga con la onda, una vez por mes |
| `/minijefe`, `/arena` | Llaman a los amigos a pelear juntos |
| `/areas` | Lo que se desbloquea en cada área |
| `/mision` | Pide una misión, muestra cómo va o la cobra |
| `/navidad` | Regalos, árbol y calendario, del 1 de diciembre al 5 de enero |
| `/personalizar` | Color, sombrero, fondo, animación, insignia y nombre |
| `/clawdsito help` | Todos los demás |

### Mascotas

Aparecen al entrenar. Hay lugar para seis, y uno más por cada viaje en el tiempo. Cada habilidad tiene nivel, de F a SS+, y
sube mandándolas a aprender o fusionando dos del mismo rango. Además hay doce especiales, que no ocupan lugar: siete se
consiguen en las fiestas del año, tres en Navidad, una en el vacío y otra con diez viajes en el tiempo.

Tres fiestas se juegan enteras, además del verano y la Navidad. En **Los enamorados** (febrero) se comparte amor con los amigos y
se le puede coquetear a un dragón. En **Pascua** se doman conejos, se junta para el dios conejo y se llama al jefe conejo. En la
**Noche de brujas** (octubre) se asusta con «¡bú!», se frena al murciélago calabaza y a veces aparece una escoba. Cada una tiene
tareas, una misión que da su mascota y, en las dos últimas, un jefe al que le tiran entre todos.

### Cocina

Desde el área 5, en el Taller, hay quince comidas: suman vida, ataque, defensa o niveles, o dan experiencia a un oficio. Lo que
suman dura hasta viajar en el tiempo.

### Los dragones 11 a 15

Cada uno es un tablero que se pelea a solas, con sus reglas: esquivar una lluvia de fuego, juntar orbes, contestar preguntas,
cruzar casillas de colores y rodear al dragón con tres mascotas. Se puede practicar gratis todas las veces que quieras.

### La cima y el vacío

Después de vencer al Dragón del Tiempo se puede ir a la cima: una pelea en seis fases, cada una con su regla según el número
de turno. Ganarla da un salto épico, y cada salto sube un área del vacío. El vacío está cerrado hasta que entre todos los que
juegan se junta lo que pide; entonces queda abierto unos días. Una caja del vacío vale ahí por 25 extremas. Cada área tiene sus contras, su equipo y su dragón.

Después de llegar al vacío 5 se puede armar un mecha y pelear la revancha de la cima, en seis fases: las dos primeras son las de
Epic RPG y las otras cuatro, propias. Tiene práctica gratis desde que se abre la cima.

## Cuenta

Sin cuenta se juega solo y la partida queda en esa computadora. Con cuenta hay un solo Clawd, el mismo en todas tus computadoras, y podés jugar con amigos. Para crearla, **Menú**, Amigos, **Entrar con Google**: se abre la página de Google, pegás el código que ya quedó copiado y elegís tu apodo.

Nadie aparece solo en tu lista: agregás a cada amigo por su apodo y él acepta. Tus amigos no ven a tus otros amigos, salvo que los invites al mismo grupo para pelear con un dragón.

**Grupo**: es solo para los dragones 1 a 9 y los del vacío, de 2 a 4 amigos de la misma área, cada uno con su llave. Se arma en **Menú**, Jugar, Próximo dragón, y se deshace al terminar.

**Eventos** (minijefe, arena, lluvia de monedas y demás): no hace falta grupo. Los ven todos los amigos de quien lo abrió, en Jugar, Con amigos, y quedan abiertos 15 minutos. La arena grande y el jefe grande son para todos, de lunes a viernes a las 14; la lotería se sortea a las 15 (hora argentina).

Con cuenta, cada jugada la decide el servidor con su propio reloj: cambiar la hora o editar los archivos de tu computadora no cambia nada.

Qué se guarda en el servidor: una huella del número con el que Google identifica tu cuenta, tu apodo, la partida y qué está haciendo Clawd. Google no nos da tu nombre ni tu email. Nunca se mandan tus chats ni tu código.

## El servidor

Es una función de Supabase (`server/index.ts`, tablas en `server/schema.sql`) que usa las mismas reglas que el mod. La función publicada es una línea que importa este archivo desde GitHub, fijado a un commit:

```ts
import 'https://raw.githubusercontent.com/Vata74/clawdsito/COMMIT/server/index.ts'
```

`server/haiku.ts` es Haiku, un jugador automático: reglas fijas, sin ningún modelo ni tokens. Juega con las mismas esperas y el mismo azar que los demás, y el reloj de la base (`pg_cron`) lo despierta cada minuto. Se da de alta con `server/haiku.sql`.

`clawd-pet/hooks/version.ts` va con cada versión: `BUILD` es el número del medio de `plugin.json`, y subir `OLDEST` deja afuera a las que ya no entienden las reglas. Lo que se está probando va en la rama `prueba`, sin tocar `RELEASED`: nadie lo baja ni recibe aviso. Para liberarlo, se iguala `RELEASED` a `BUILD`, se une a `main` y se despliega el servidor.

Para entrar con Google necesita dos secretos, `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`, de un cliente de tipo "TVs and Limited Input devices".

## Licencia

MIT, salvo el personaje Clawd y sus dibujos, que son de Anthropic: ver [NOTICE](NOTICE). Sale de [claude-pet](https://github.com/yuyongyan29-dev/claude-pet), de yuyongyan.

Un código de regalo se agrega con una fila en `codes`: el código en mayúsculas, el premio y hasta cuándo vale.

```sql
insert into codes (code, prize, until) values ('FINDE', '{"epic": 3, "coins": 5000, "items": {"caja2": 1}}', now() + interval '7 days');
```
