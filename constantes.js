// Constantes compartidas de formularios (preparados/componentes).
// Usado por index.html, sucursal.html y preparados.html. Si se agrega o cambia una
// forma farmacéutica, estado o unidad, se edita ACA UNA SOLA VEZ y
// se refleja en todas. Debe coincidir con los CHECK de la
// base de datos (tablas preparados y componentes).

const ESTADOS   = ['Sin precio','En laboratorio','Listo para retirar','Entregado'];
// Estados de negociación con sucursal (no aparecen en ESTADOS porque no son parte
// del combo de edición manual en index.html/preparados.html; se asignan solo por código).
const ESTADOS_SUCURSAL = ['Pedido nuevo','Precio propuesto','Rechazado','Cancelado por sucursal'];
// 'Cancelado' (cancelado por San Martín) tampoco está en ESTADOS: se asigna con el botón
// Cancelar (form-preparado.js). Los preparados nunca se borran.
// Qué texto ve la sucursal en sucursal.html para cada estado interno (para mostrar
// el tag "sucursal ve" en index.html). Ver crearTarjeta() en sucursal.html.
const ESTADO_TAG_SUCURSAL = {
  'Pedido nuevo': 'Esperando respuesta',
  'Precio propuesto': 'Precio propuesto',
  'Rechazado': 'Rechazado',
  'Cancelado por sucursal': 'Cancelado',
  'Sin precio': 'En preparación',
  'En laboratorio': 'En preparación',
  'Listo para retirar': 'Para retirar',
  'Entregado': 'Entregado'
};
const FORMAS    = ['Solución','Loción','Emulsión','Crema','Crema de enjuague','Ungüento','Gel','Spray','Shampoo','Cápsulas','Suspensión','Jarabe','Gotas','Polvo','Sobres','Oro Base','Glóbulos'];
const UNIDADES  = ['ml','g','mg','unidades','UI'];
const UNID_COMP = ['ml','g','mg','%','‰','mcg','UI','c.s.p','mg/ml','g/ml','mcg/ml','UI/ml'];

// Unidad fija (bloqueada) segun forma farmaceutica
const FORMA_UNIDAD = {
  'Solución':'ml','Loción':'ml','Spray':'ml','Shampoo':'ml','Suspensión':'ml','Jarabe':'ml','Gotas':'ml',
  'Cápsulas':'unidades','Sobres':'unidades',
  'Emulsión':null,'Crema':null,'Crema de enjuague':null,'Ungüento':null,'Gel':null,'Polvo':null,'Oro Base':null,'Glóbulos':null
};
const FORMA_UNIDAD_BLOQUEADA = ['Solución','Loción','Spray','Shampoo','Suspensión','Jarabe','Gotas','Cápsulas','Sobres'];
const FORMA_UNIDAD_OPCIONES = {'Emulsión':['ml','g'],'Crema':['g','mg','UI'],'Crema de enjuague':['g','mg','UI'],'Ungüento':['g','mg','UI'],'Gel':['g','mg','UI'],'Polvo':['g','mg','UI'],'Oro Base':['g','mg','UI'],'Glóbulos':['g','mg','UI']};

// Sucursales que hacen pedidos (mismo texto que usuarios_autorizados.sucursal y
// preparados.origen_sucursal). Un preparado con origen_sucursal sale con el tag,
// se imprime como pedido de sucursal y la sucursal lo ve en su portal, aunque lo
// haya cargado San Martín.
const SUCURSALES = ['Constitución','Alem','Güemes','Diagonal'];
// El cliente que representa a cada sucursal se marca en la base (clientes.sucursal,
// 'MRL (Sucursal Constitución)' → Constitución, 'Sucursal Alem' → Alem, 'Sucursal Güemes' → Güemes,
// 'Sucursal Diagonal' → Diagonal): sus preparados llevan siempre
// esa sucursal, lo garantiza el trigger trg_asignar_sucursal_por_cliente.
