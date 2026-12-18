/* ===== Configurações de contato (edite aqui) ===== */
const CONFIG = {
  whatsapp: '558233134004', // confirme se este número atende no WhatsApp
  mensagem: 'Olá! Gostaria de fazer um pedido / reserva no Filé do Zezé.',
  anota: 'https://anota.ai'  // troque pelo link oficial do cardápio no Anota AI
};

/* ===== Cardápio: coloque o caminho da foto em "img" (ex.: 'img/camarao.jpg') ===== */
const CATEGORIAS = ['Carnes e Grelhados','Frutos do Mar e Peixes','Pratos Regionais','Entradas e Petiscos','Bebidas e Sobremesas'];
const PRATOS = [
  {n:'Carne de Sol à Mendes de Barros',c:0,p:103.93,e:'🥩',d:'Carne de sol grelhada com acompanhamentos.'},
  {n:'Frango à Parmegiana',c:0,p:45.99,e:'🍗',d:'Filé de frango empanado com molho e queijo.'},
  {n:'Galeto Desossado',c:0,p:68.99,pre:'a partir de ',e:'🍖',d:'Galeto desossado na brasa.'},
  {n:'Filé Tradicional com Queijo',c:0,e:'🧀',d:'Consulte o valor no atendimento.'},
  {n:'Alcatra',c:0,e:'🥩',d:'Corte grelhado. Consulte o valor.'},
  {n:'Camarão à Grega',c:1,p:164.99,e:'🦐',d:'Camarões ao molho cremoso à grega.'},
  {n:'Dourado na Brasa',c:1,p:143.83,e:'🐟',d:'Peixe dourado assado na brasa.'},
  {n:'Camarão Acebolado',c:1,p:101.99,e:'🦐',d:'Camarão salteado com cebola.'},
  {n:'Camarão Crocante',c:1,p:99.99,e:'🍤',d:'Camarão empanado e crocante.'},
  {n:'Ostra',c:1,e:'🦪',d:'Consulte disponibilidade e valor.'},
  {n:'Escondidinho de Camarão',c:2,p:120.89,e:'🍲',d:'Purê de macaxeira recheado com camarão.'},
  {n:'Arrumadinho de Charque',c:2,p:120.99,e:'🍛',d:'Charque com feijão, farofa e vinagrete.'},
  {n:'Arrumadinho de Carne de Sol',c:2,p:109.99,e:'🍛',d:'Carne de sol com feijão, farofa e vinagrete.'},
  {n:'Escondidinho de Carne de Sol',c:2,p:87.98,e:'🍲',d:'Purê gratinado sobre carne de sol desfiada.'},
  {n:'Caldinho de Feijão',c:3,p:13.99,e:'🥣',d:'Clássico para começar.'},
  {n:'Pão de Alho',c:3,p:13.99,e:'🥖',d:'Quentinho e crocante.'},
  {n:'Pizzas',c:3,e:'🍕',d:'Vários sabores. Consulte o cardápio.'},
  {n:'Cerveja Gelada',c:4,e:'🍺',d:'Bem gelada, para o happy hour.'},
  {n:'Sorvete de Chocolate',c:4,e:'🍨',d:'Sobremesa leve e gelada.'},
  {n:'Sobremesa do Zezé',c:4,e:'🍮',d:'A sobremesa da casa.'}
];

const $ = s => document.querySelector(s);
const brl = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

/* WhatsApp */
const zapUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem)}`;
document.querySelectorAll('[data-zap]').forEach(a => a.href = zapUrl);
$('#link-anota').href = CONFIG.anota;

/* Cardápio com filtro */
function render(cat){
  $('#grade').innerHTML = PRATOS.filter(p => cat === -1 || p.c === cat).map(p => `
    <article class="prato">
      <div class="prato-foto" aria-hidden="${!p.img}">${p.img ? `<img src="${p.img}" alt="${p.n}" loading="lazy">` : p.e}</div>
      <div class="prato-corpo">
        <h3>${p.n}</h3><p>${p.d}</p>
        <b>${p.p ? (p.pre||'') + brl(p.p) : 'Consulte o valor'}</b>
      </div>
    </article>`).join('');
}
const filtros = $('#filtros');
['Todos',...CATEGORIAS].forEach((nome,i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = nome; b.setAttribute('aria-pressed', i === 0);
  b.onclick = () => {
    filtros.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render(i - 1);
  };
  filtros.appendChild(b);
});
render(-1);

/* Menu mobile */
const btn = document.querySelector('.menu-btn'), nav = $('#nav');
btn.onclick = () => btn.setAttribute('aria-expanded', nav.classList.toggle('aberto-menu'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('aberto-menu'); btn.setAttribute('aria-expanded', false);
}));

/* Aberto agora? (quarta a segunda, 11h às 00h; fechado às terças) */
(function(){
  const d = new Date(), dia = d.getDay(), h = d.getHours();
  const aberto = h >= 11 && dia !== 2;
  $('#status').textContent = aberto ? 'Aberto agora · fecha às 00h' : 'Fechado agora · abre às 11h (quarta a segunda)';
})();

$('#ano').textContent = new Date().getFullYear();
